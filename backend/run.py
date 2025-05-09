

from app import create_app, db

app = create_app()
# from .routes import api
# app.register_blueprint(api)

if __name__ == "__main__":
    with app.app_context():
        db.create_all()  # Ensures tables are created before the first run
    app.run(debug=True)
