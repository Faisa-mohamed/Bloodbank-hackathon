from flask import Flask, render_template

app = Flask(__name__)

# 🏠 Homepage (donor side)
@app.route("/")
def index():
    return render_template("index.html")

# 👨‍⚕️ Admin Dashboard
@app.route("/admin")
def admin():
    # Temporary fake data (replace with database later)
    donors = [
        {"name": "Ali", "bloodGroup": "O+", "location": "Nairobi"},
        {"name": "Maryam", "bloodGroup": "A-", "location": "Mombasa"},
    ]

    total_units = 25
    total_donors = len(donors)
    donations_this_week = 7
    critical_shortages = 2

    return render_template(
        "admin.html",
        total_units=total_units,
        total_donors=total_donors,
        donations_this_week=donations_this_week,
        critical_shortages=critical_shortages,
        donors=donors
    )

if __name__ == "__main__":
    app.run(debug=True)
