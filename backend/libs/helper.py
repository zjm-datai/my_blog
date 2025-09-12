
from fastapi import Request

def extract_remote_ip(request: Request) -> str:
    """
    从 Request 对象中提取客户端的真实IP地址
    
    优先检查常见的代理头（如 X-Forwarded-For、X-Real-IP ），
    如果没有则使用 request.client.host 作为 fallback
    """
    # 检查 X-Forwarded-For 头（多个代理时，第一个 IP 是原始客户端 IP）
    x_forwarded_for = request.headers.get("X-Forwarded-For")
    if x_forwarded_for:
        # X-Forwarded-For 格式通常为：client_ip, proxy1_ip, proxy2_ip
        return x_forwarded_for.split(",")[0].strip()
    
    # 检查 X-Real-IP 头（通常由反向代理设置，直接指向原始客户端 IP）
    x_real_ip = request.headers.get("X-Real-IP")
    if x_real_ip:
        return x_real_ip.strip()
    
    # 如果没有代理头，直接使用客户端 IP（可能是最后一个代理的 IP）
    if request.client:
        return request.client.host
    
    # 极端情况下返回默认值
    return "unknown"
