import pandas as pd
from app import db, create_app
from app.models import SkillMilestone

app = create_app()
app.app_context().push()

df = pd.read_csv("app/data/child_skill_milestones.csv")

for _, row in df.iterrows():
    milestone = SkillMilestone(
        age_months=int(row["Age (Months)"]),
        category=row["Skill Category"],
        description=row["Milestone Description"]
    )
    db.session.add(milestone)

db.session.commit()
print("✅ Skill milestones loaded successfully.")

