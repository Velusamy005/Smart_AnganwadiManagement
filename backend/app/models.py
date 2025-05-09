
from . import db
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime

# Register Model
class Register(db.Model):
    __tablename__ = 'register'
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(50), nullable=True)
    last_name = db.Column(db.String(50), nullable=True)
    guardian_name = db.Column(db.String(150), nullable=True)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    role = db.Column(db.String(50), nullable=False)  # Admin/Public
    admin_number = db.Column(db.String(50), unique=True, nullable=True)  # Only for Admins

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def __repr__(self):
        return f"<Register {self.email} ({self.role})>"

# Child Model

class Child(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    child_id = db.Column(db.String(50), unique=True, nullable=False)
    name = db.Column(db.String(100), nullable=False)
    #age =   db.Column(db.Integer, nullable=False)  
    date_of_birth = db.Column(db.Date, nullable=False)  # ✅ Use DOB instead of age
    gender = db.Column(db.String(10), nullable=False)
    parent_name = db.Column(db.String(100), nullable=True)
    date_of_registration = db.Column(db.DateTime, default=datetime.utcnow, nullable=True)
    growth_records = db.relationship('GrowthRecord', backref='child', lazy=True)
    attendance = db.relationship('Attendance', backref='child', lazy=True)

    def __repr__(self):
        return f"<Child {self.name} ({self.child_id})>"

    @property
    def age_in_years(self):
        today = datetime.utcnow().date()
        return (today - self.date_of_birth).days // 365

# Growth Record Model (For child growth data, e.g., height, weight, BMI)
class GrowthRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    child_id = db.Column(db.Integer, db.ForeignKey('child.id'), nullable=False)
    height_cm = db.Column(db.Float, nullable=False)
    weight_kg = db.Column(db.Float, nullable=False)
    bmi = db.Column(db.Float, nullable=False)
    bmi_range = db.Column(db.String(50), nullable=False)  # BMI Category (e.g., Deficiency, Normal, Excess)
    date_recorded = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
         return f"<GrowthRecord ID {self.id} for Child ID {self.child_id} on {self.date_recorded}>"
        

# Attendance Model (For marking attendance of children)
class Attendance(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    child_id = db.Column(db.Integer, db.ForeignKey('child.id'), nullable=False)
    date = db.Column(db.Date, nullable=False)
    status = db.Column(db.String(10), nullable=False)  # Present/Absent
    date_recorded = db.Column(db.DateTime, default=datetime.utcnow)

    __table_args__ = (
        db.UniqueConstraint('child_id', 'date', name='unique_child_attendance'),
    )

    def __repr__(self):
        return f"<Attendance ID {self.id} for Child ID {self.child_id} on {self.date}>"

# Feedback Model (For submitting feedback or grievances)
class Feedback(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    child_name = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    date_submitted = db.Column(db.DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Feedback from {self.name} for {self.child_name}>"

#Immunization Schedule
class ImmunizationSchedule(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    age_label = db.Column(db.String(50), nullable=False)
    weeks = db.Column(db.Integer, nullable=False)
    vaccine_name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255), nullable=True)

    def __repr__(self):
        return f"<Vaccine {self.vaccine_name} at {self.age_label}>"


class SkillMilestone(db.Model):
    __tablename__ = 'skill_milestone'
    id = db.Column(db.Integer, primary_key=True)
    age_months = db.Column(db.Integer, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    description = db.Column(db.String(255), nullable=False)

class SkillProgress(db.Model):
    __tablename__ = 'skill_progress'
    id = db.Column(db.Integer, primary_key=True)
    child_id = db.Column(db.Integer, db.ForeignKey('child.id'), nullable=False)
    milestone_id = db.Column(db.Integer, db.ForeignKey('skill_milestone.id'), nullable=False)
    achieved = db.Column(db.Boolean, default=False)
    date_achieved = db.Column(db.DateTime, nullable=True)

