
import os
import sys
import logging
from datetime import datetime
from zoneinfo import ZoneInfo
from typing import TYPE_CHECKING
from logging.handlers import TimedRotatingFileHandler

from configs import config

TRACE_LEVEL = 5  # 自定义 trace 等级，低于 DEBUG

def trace(self, message, *args, **kwargs):
    """支持 logger.trace(...) 调用"""
    if self.isEnabledFor(TRACE_LEVEL):
        self._log(TRACE_LEVEL, message, args, **kwargs)


class FixedTimezoneFormatter(logging.Formatter):
    """使用指定时区格式化日志时间"""
    
    def __init__(self, *args, tz: ZoneInfo, **kwargs):
        super().__init__(*args, **kwargs)
        self.tz = tz

    def formatTime(self, record, datefmt=None):
        dt = datetime.fromtimestamp(record.created).astimezone(self.tz)
        return dt.isoformat(timespec="seconds")


def setup_logging():

    logging.getLogger("httpcore").setLevel(logging.WARNING)
    logging.getLogger("httpx").setLevel(logging.WARNING)

    # 注册自定义日志级别 TRACE
    logging.addLevelName(TRACE_LEVEL, "TRACE")
    logging.Logger.trace = trace

    # 格式化器（使用指定时区）
    formatter = FixedTimezoneFormatter(
        fmt="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        tz=config.get_zoneinfo()
    )

    # 控制台输出 handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setFormatter(formatter)

    handlers = [console_handler]

    # 文件输出 handler（按时间轮转）
    if config.TO_FILE:
        os.makedirs(config.LOG_DIR, exist_ok=True)
        log_path = os.path.join(config.LOG_DIR, config.LOG_FILENAME)

        file_handler = TimedRotatingFileHandler(
            filename=log_path,
            when=config.ROTATE_WHEN,
            interval=config.ROTATE_INTERVAL,
            backupCount=config.ROTATE_BACKUP_COUNT,
            encoding="utf-8",
            utc=False  # 我们自己处理时区
        )
        file_handler.setFormatter(formatter)
        handlers.append(file_handler)

    # 设置 root logger
    root_logger = logging.getLogger()
    root_logger.setLevel(logging.DEBUG if config.DEBUG else config.get_log_level())
    root_logger.handlers.clear()
    for handler in handlers:
        root_logger.addHandler(handler)

    # 禁用 noisy 第三方 logger
    for name in config.DISABLE_LOGGERS:
        logging.getLogger(name).disabled = True

    # 如果在 debug 模式下，开放部分 logger
    for name in config.DEBUG_LOGGERS:
        logger = logging.getLogger(name)
        if config.DEBUG:
            logger.setLevel(logging.DEBUG)
            logger.disabled = False
        else:
            logger.disabled = True

    # 输出一条初始化成功日志
    logging.getLogger(__name__).info(
        "Logging initialized | level=%s | file=%s | tz=%s",
        config.LOG_LEVEL,
        os.path.join(config.LOG_DIR, config.LOG_FILENAME) if config.TO_FILE else "N/A",
        config.TIMEZONE,
    )
