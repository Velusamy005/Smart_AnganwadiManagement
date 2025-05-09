
from flask import Blueprint, request, jsonify
from . import db
from .models import Register, Child, GrowthRecord, Attendance, Feedback, SkillMilestone, SkillProgress
from sqlalchemy import and_
from datetime import datetime, timedelta, date
import random
import re
import os
import json
import pandas as pd 
from .utils.bmi_utils import calculate_bmi, get_bmi_status
from werkzeug.security import generate_password_hash, check_password_hash

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, '../app')

immunization_path = os.path.join(BASE_DIR, "immunization_schedule.csv")
immunization_df = pd.read_csv(immunization_path)


api = Blueprint('api', __name__)



def is_valid_email(email):
    return re.match(r"^[\w\.-]+@[\w\.-]+\.\w+$", email) is not None

def is_valid_age(age):
    try:
        age = int(age)
        return age > 0
    except (ValueError, TypeError):
        return False


def is_strong_password(password):
    return (
        len(password) >= 8
        and any(char.isdigit() for char in password)
        and any(char.isalpha() for char in password)
    )

def generate_sequential_child_id():
    last_child = Child.query.order_by(Child.id.desc()).first()
    next_id = (last_child.id + 1) if last_child else 1
    return f"CHILD{next_id:04d}"  # CHILD0001, CHILD0002, ...

def generate_sequential_admin_number():
    last_admin = Register.query.filter_by(role="Admin").order_by(Register.id.desc()).first()
    next_id = (last_admin.id + 1) if last_admin else 1
    return f"ADMIN{next_id:04d}"  # ADMIN0001, ADMIN0002, ...

# ✅ SIGNUP
@api.route("/signup", methods=["POST"])
def signup():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    role = data.get("role")

    if not is_valid_email(email):
        return jsonify({"message": "Invalid email format"}), 400

    if Register.query.filter_by(email=email).first():
        return jsonify({"message": "Email already exists"}), 400

    if not is_strong_password(password):
        return jsonify({
            "message": "Password must be at least 8 characters long, contain a letter and a number"
        }), 400

    if role == "Public":
        first_name = data.get("first_name")
        last_name = data.get("last_name")
        #age = data.get("age")
        gender = data.get("gender")
        guardian_name = data.get("guardian_name")
        dob_str = data.get("date_of_birth")

        if not all([first_name, last_name, gender, guardian_name, dob_str]):
            return jsonify({"message": "Missing required fields for Public user"}), 400

        try:
            date_of_birth = datetime.strptime(dob_str, "%Y-%m-%d")
        except ValueError:
            return jsonify({"message": "Invalid date format. Use YYYY-MM-DD."}), 400

        #if not is_valid_age(age):
         #   return jsonify({"message": "Invalid age, it must be a positive integer"}), 400

        new_user = Register(
            first_name=first_name,
            last_name=last_name,
            guardian_name=guardian_name,
            email=email,
            role=role
        )
        new_user.set_password(password)
        db.session.add(new_user)
        db.session.commit()

        child_id = generate_sequential_child_id()
        child = Child(
            child_id=child_id,
            name=f"{first_name} {last_name}",
            #age=age,
            date_of_birth = date_of_birth,
            gender=gender,
            parent_name=guardian_name,
            
        )
        db.session.add(child)
        db.session.commit()

        return jsonify({"message": "Registered successfully", "child_id": child_id})

    elif role == "Admin":
        admin_number = generate_sequential_admin_number()

        new_user = Register(
            email=email,
            role=role,
            admin_number=admin_number
        )
        new_user.set_password(password)
        db.session.add(new_user)
        db.session.commit()

        return jsonify({"message": "Admin registered successfully", "admin_number": admin_number})

    else:
        return jsonify({"message": "Invalid role. Must be 'Public' or 'Admin'"}), 400




# ✅ ADMIN LOGIN
@api.route("/admin/login", methods=["POST"])
def admin_login():
    data = request.json
    email = data.get("email")
    password = data.get("password")
    admin_number = data.get("admin_number")

    if not is_valid_email(email):
        return jsonify({"message": "Invalid email format"}), 400

    user = Register.query.filter_by(email=email).first()

    if (
        not user
        or not user.check_password(password)
        or user.role != "Admin"
        or user.admin_number != admin_number
    ):
        return jsonify({"message": "Invalid credentials or Admin Number"}), 401

    return jsonify({"message": "Admin login successful"})

# ✅ PUBLIC LOGIN
@api.route("/public/login", methods=["POST"])
def public_login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not is_valid_email(email):
        return jsonify({"message": "Invalid email format"}), 400

    user = Register.query.filter_by(email=email).first()
    if not user or not user.check_password(password) or user.role != "Public":
        return jsonify({"message": "Invalid credentials or not a Public user"}), 401

    return jsonify({"message": "Public login successful"})

# ✅ GROWTH RECORD
@api.route("/growth", methods=["POST"])
def record_growth():
    data = request.json
    child_id = data.get("child_id")
    height = float(data.get("height_cm"))
    weight = float(data.get("weight_kg"))

    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    bmi = calculate_bmi(weight, height)

    
    
    status = get_bmi_status(child.age_in_years, child.gender, bmi)

    # Ensure BMI status is calculated correctly and handled for age out-of-range
    if status == "Age not in WHO data range (0–5 years)":
        return jsonify({
            "message": "Child's age is out of the WHO data range for BMI-for-age calculation."
        }), 400

    record = GrowthRecord(
        child_id=child.id,  # child.id, not child_id
        height_cm=height,
        weight_kg=weight,
        bmi=bmi,
        bmi_range=status
    )
    db.session.add(record)
    db.session.commit()

    return jsonify({"bmi": bmi, "status": status})

# ✅ ATTENDANCE
@api.route("/attendance", methods=["POST"])
def mark_attendance():
    data = request.json
    child_id = data.get("child_id")
    date = datetime.strptime(data.get("date"), "%Y-%m-%d").date()
    status = data.get("status")

    if status not in ["Present", "Absent"]:
        return jsonify({"message": "Invalid attendance status. Must be 'Present' or 'Absent'"}), 400

    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    # ✅ Check if attendance already exists for that child on that date
    existing = Attendance.query.filter_by(child_id=child.id, date=date).first()
    if existing:
        return jsonify({"message": "Attendance already marked for this child on this date."}), 400

    record = Attendance(
        child_id=child.id,
        date=date,
        status=status
    )
    db.session.add(record)
    db.session.commit()

    return jsonify({"message": "Attendance recorded"})


# ✅ FEEDBACK / GRIEVANCE
@api.route("/feedback", methods=["POST"])
def submit_feedback():
    data = request.json
    name = data.get("name")
    email = data.get("email")
    child_name = data.get("child_name")
    message = data.get("message")
    print(f"Received email: '{email}'")
    if not is_valid_email(email):

        return jsonify({"message": "Invalid email format"}), 400
    

    feedback = Feedback(
        name=name,
        email=email,
        child_name=child_name,
        message=message
    )

    db.session.add(feedback)
    db.session.commit()

    return jsonify({"message": "Feedback submitted"})


@api.route("/child/<child_id>", methods=["GET"])
def get_child_by_id(child_id):
    email = request.args.get("email")  # Validate who is making the request

    if not email or not is_valid_email(email):
        return jsonify({"message": "Valid email is required"}), 400

    user = Register.query.filter_by(email=email, role="Public").first()
    if not user:
        return jsonify({"message": "User not found or not a public user"}), 404

    child = Child.query.filter_by(child_id=child_id).first()
    if not child or child.parent_name != user.guardian_name:
        return jsonify({"message": "Unauthorized access"}), 403

    return jsonify({
        "name": child.name,
        "date_of_birth": child.date_of_birth.strftime("%Y-%m-%d") if child.date_of_birth else None,
        "parent_name": child.parent_name,
        "date_of_registration": child.date_of_registration.strftime("%Y-%m-%d") if child.date_of_registration else None
    })

@api.route("/growth/<child_id>", methods=["GET"])
def get_growth_records(child_id):
    email = request.args.get("email") 

    if not email or not is_valid_email(email):
        return jsonify({"message": "Valid email is required"}), 400

    user = Register.query.filter_by(email=email, role="Public").first()
    if not user:
        return jsonify({"message": "User not found or not a public user"}), 404

    child = Child.query.filter_by(child_id=child_id).first()
    if not child or child.parent_name != user.guardian_name:
        return jsonify({"message": "Unauthorized access"}), 403


    records = GrowthRecord.query.filter_by(child_id=child.id).all()
    result = [
        {
            "height_cm": r.height_cm,
            "weight_kg": r.weight_kg,
            "bmi": r.bmi,
            "bmi_range": r.bmi_range,
            "date_recorded": r.date_recorded.strftime("%Y-%m-%d")
        }
        for r in records
    ]
    return jsonify(result)


@api.route("/attendance/<child_id>", methods=["GET"])
def get_attendance_records(child_id):
    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    records = Attendance.query.filter_by(child_id=child.id).all()
    result = [
        {
            "date": r.date.strftime("%Y-%m-%d"),
            "status": r.status
        }
        for r in records
    ]
    return jsonify(result)



@api.route("/stats", methods=["GET"])
def get_stats():
    total_children = Child.query.count()
    feedbacks = Feedback.query.order_by(Feedback.date_submitted.desc()).limit(5).all()
    
    recent_feedback = [
        {
            "name": f.name,
            "child_name": f.child_name,
            "message": f.message,
            "submitted": f.date_submitted.strftime("%Y-%m-%d")
        }
        for f in feedbacks
    ]

    
    food_chart = [
"Monday:	Tomato Rice, Complementary Weaning Food (CWF)",
"Tuesday	:Mixed Rice with Green Gram, CWF",
"Wednesday:	Vegetable Pulav, Boiled Egg, CWF",
"Thursday:	Lemon Rice, Boiled Egg, CWF",
"Friday:	Dhal Rice, Boiled Egg, CWF",
"Saturday:	Mixed Rice, Boiled Egg, CWF",
"Sunday: Dry Ration (Rice and Dhal)"
    ]

    mind_games = ["Action Songs and Rhymes",

"Storytelling Sessions",

"Puzzles and Matching Games",

"Building Blocks and Sorting Activities",

"Creative Arts and Crafts",

"Outdoor Play and Nature Walks",

"Role-Playing and Puppet Shows"]
    
    

    return jsonify({
        "total_children": total_children,
        "recent_feedback": recent_feedback,
        "food_chart": food_chart,
        "mind_games": mind_games
    })

@api.route("/growth/latest/<child_id>", methods=["GET"])
def get_latest_growth(child_id):
    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    record = (
        GrowthRecord.query
        .filter_by(child_id=child.id)
        .order_by(GrowthRecord.date_recorded.desc())
        .first()
    )

    if not record:
        return jsonify({"message": "No growth record found"}), 404

    return jsonify({
        "bmi": record.bmi,
        "status": record.bmi_range,
        "date_recorded": record.date_recorded.strftime("%Y-%m-%d")
    })


@api.route("/growth/history/<child_id>", methods=["GET"])
def get_growth_history(child_id):
    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    records = (
        GrowthRecord.query
        .filter_by(child_id=child.id)
        .order_by(GrowthRecord.date_recorded.asc())
        .all()
    )

    result = [
        {
            "date": r.date_recorded.strftime("%Y-%m-%d"),
            "bmi": r.bmi
        }
        for r in records
    ]
    return jsonify(result)

# ✅ Immunization Route
@api.route("/immunization/<child_id>",methods=["GET"])
def get_immunization(child_id):
    try:
        child = Child.query.filter_by(child_id=child_id).first()
        if not child:
            return jsonify({"error": "Child not found"}), 404

        dob = child.date_of_birth
        if not dob:
            return jsonify({"error": "Date of birth not found for this child"}), 400

        today = datetime.today().date()
        age_in_weeks = (today - dob).days // 7

        with open("D:/Semester8/backend/app/immunization_schedule.csv", "r") as f:
            print(f.read())

        schedule_df = pd.DataFrame(immunization_df)
        schedule_df["weeks"] = pd.to_numeric(schedule_df["weeks"], errors="coerce")
        schedule_df.dropna(subset=["weeks"], inplace=True)

        upcoming_vaccines = schedule_df[schedule_df["weeks"] >= age_in_weeks]
        upcoming_vaccines = upcoming_vaccines.sort_values("weeks")

        vaccines_list = []
        for _, row in upcoming_vaccines.iterrows():
            due_date = dob + timedelta(weeks=int(row["weeks"]))

            vaccines_list.append({
                "name": row["vaccine_name"],
                "agegroup": row["age_label"],
                "details": row["description"],
                "due_date": due_date.strftime("%d %b %Y"),
            })

        return jsonify(vaccines_list)

    except Exception as e:
        print("Error in /immunization/<child_id>:", e)
        return jsonify({"error": str(e)}), 500


@api.route("/skills/<child_id>", methods=["GET"])
def get_skills_for_child(child_id):
    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    all_milestones = SkillMilestone.query.order_by(SkillMilestone.age_months.asc()).all()
    completed = {p.milestone_id for p in SkillProgress.query.filter_by(child_id=child.id).all()}

    # Calculate age in months
    today = date.today()
    dob = child.date_of_birth
    age_months = (today.year - dob.year) * 12 + (today.month - dob.month)

    response = [
        {
            "id": m.id,
            "age_months": m.age_months,
            "category": m.category,
            "description": m.description,
            "completed": m.id in completed,
            "overdue": m.age_months <= age_months and m.id not in completed  # Mark as overdue
        }
        for m in all_milestones
    ]
    return jsonify({
        "milestones": response,
        "date_of_birth": child.date_of_birth.strftime("%Y-%m-%d") if child.date_of_birth else None,
        "age_months": age_months  # Return child's age in months
    })

@api.route("/skills/update/<child_id>", methods=["POST"])
def update_skills_for_child(child_id):
    child = Child.query.filter_by(child_id=child_id).first()
    if not child:
        return jsonify({"message": "Child not found"}), 404

    data = request.json.get("completed_ids", [])

    # Clear previous progress
    SkillProgress.query.filter_by(child_id=child.id).delete()

    # Add new records
    for milestone_id in data:
        db.session.add(SkillProgress(child_id=child.id, milestone_id=milestone_id, achieved=True, date_achieved=datetime.now()))

    db.session.commit()
    return jsonify({"message": "Skill progress updated"})


@api.route("/children", methods=["GET"])
def get_all_children():
    children = Child.query.all()
    return jsonify([
        {
            "child_id": child.child_id,
            "name": child.name,
            "date_of_birth": child.date_of_birth.strftime("%Y-%m-%d") if child.date_of_birth else None,
            "parent_name": child.parent_name or child.guardian_name,
            "date_of_registration": child.date_of_registration.strftime("%Y-%m-%d") if child.date_of_registration else None
        }
        for child in children
    ])

