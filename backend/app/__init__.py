# from flask import Flask
# from flask_sqlalchemy import SQLAlchemy
# from flask_migrate import Migrate
# from flask_cors import CORS
# from .config import Config

# db = SQLAlchemy()
# migrate = Migrate()

# def create_app():
#     app = Flask(__name__)
#     app.config.from_object(Config)

#     db.init_app(app)
#     migrate.init_app(app, db)
#     CORS(app)  # Enable CORS for all routes

#     from .routes import main
#     app.register_blueprint(main)

#     return app

from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from .config import Config
from flask_migrate import Migrate



db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    migrate = Migrate()
    migrate.init_app(app, db)



    db.init_app(app)
    CORS(app)

    from .routes import api
    app.register_blueprint(api)

    return app
