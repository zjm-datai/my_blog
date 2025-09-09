from typing import List, Literal
from zoneinfo import ZoneInfo
from pydantic_settings import BaseSettings
from pydantic import Field, NonNegativeInt


class LogConfig(BaseSettings):
    """日志配置"""

    DEBUG: bool = Field(
        False,
        description="是否开启调试模式（优先设置 root logger 为 DEBUG）",
        env="LOG_DEBUG"
    )

    TO_FILE: bool = Field(
        True,
        description="是否将日志写入文件",
        env="LOG_TO_FILE"
    )

    LOG_DIR: str = Field(
        "storages/logs",
        description="日志文件夹路径",
        env="LOG_DIR"
    )

    LOG_FILENAME: str = Field(
        "application.log",
        description="日志文件名",
        env="LOG_FILENAME"
    )

    LOG_LEVEL: str = Field(
        "INFO",
        description="日志等级（INFO、DEBUG、WARNING、ERROR、CRITICAL）",
        env="LOG_LEVEL"
    )

    TIMEZONE: str = Field(
        "Asia/Shanghai",
        description="日志时间使用的时区",
        env="LOG_TIMEZONE"
    )

    ROTATE_WHEN: Literal["S", "M", "H", "D", "midnight", "W0", "W1", "W2", "W3", "W4", "W5", "W6"] = Field(
        "midnight",
        description="日志文件轮转时间点",
        env="LOG_WHEN"
    )

    ROTATE_INTERVAL: NonNegativeInt = Field(
        1,
        description="轮转间隔数量（单位由 ROTATE_WHEN 决定）",
        env="LOG_INTERVAL"
    )

    ROTATE_BACKUP_COUNT: NonNegativeInt = Field(
        7,
        description="保留的轮转历史日志文件数量",
        env="LOG_BACKUP_COUNT"
    )

    DISABLE_LOGGERS: List[str] = Field(
        default_factory=lambda: [],
        description="禁用的第三方 logger 名称（用英文逗号分隔）",
        env="LOG_DISABLE_LOGGERS"
    )

    DEBUG_LOGGERS: List[str] = Field(
        default_factory=lambda: [],
        description="在 debug 模式下放开输出的 logger 名称",
        env="LOG_DEBUG_LOGGERS"
    )

    def get_zoneinfo(self) -> ZoneInfo:
        return ZoneInfo(self.TIMEZONE)

    def get_log_level(self) -> int:
        import logging
        return getattr(logging, self.LOG_LEVEL.upper(), logging.INFO)
