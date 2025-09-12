
import jwt

from configs import config


class PassportService:
    def __init__(self):
        self.sk = config.SECRET_KEY

    def issue(self, payload):
        return jwt.encode(payload, self.sk, algorithm="HS256")