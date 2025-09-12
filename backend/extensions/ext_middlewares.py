

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from configs import config

def init_app(app: FastAPI):

    app.add_middleware(
        CORSMiddleware,
        allow_origins=config.ALLOWED_ORIGINS if config.ALLOWED_ORIGINS != ["*"] else ["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )