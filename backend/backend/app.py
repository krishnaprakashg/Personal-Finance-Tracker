import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ---------------- DATABASE CONNECTION ----------------
def get_db_connection():
    conn = sqlite3.connect("finance.db")
    conn.row_factory = sqlite3.Row
    return conn

# ---------------- CREATE TABLES ----------------
def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            amount INTEGER
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS incomes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            source TEXT,
            amount INTEGER
        )
    """)
    conn.commit()
    conn.close()

init_db()

# ---------------- ROUTES ----------------

@app.route("/")
def home():
    return "Finance Tracker API Running"

# ---------------- REGISTER ----------------
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("INSERT INTO users (email, password) VALUES (?, ?)", (email, password))
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        return jsonify({"message": "User already exists"}), 400

    conn.close()
    return jsonify({"message": "Registration successful"}), 201

# ---------------- LOGIN ----------------
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    conn = get_db_connection()
    user = conn.execute(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        (email, password)
    ).fetchone()
    conn.close()

    if user:
        return jsonify({"message": "Login successful"}), 200
    else:
        return jsonify({"message": "Invalid email or password"}), 401

# ---------------- ADD EXPENSE ----------------
@app.route("/add-expense", methods=["POST"])
def add_expense():
    data = request.json
    title = data.get("title")
    amount = data.get("amount")

    conn = get_db_connection()
    conn.execute("INSERT INTO expenses (title, amount) VALUES (?, ?)", (title, amount))
    conn.commit()
    conn.close()

    return jsonify({"message": "Expense added successfully"}), 201

# ---------------- GET EXPENSES ----------------
@app.route("/expenses", methods=["GET"])
def get_expenses():
    conn = get_db_connection()
    expenses = conn.execute("SELECT * FROM expenses").fetchall()
    conn.close()

    return jsonify([dict(row) for row in expenses])

# ---------------- ADD INCOME ----------------
@app.route("/add-income", methods=["POST"])
def add_income():
    data = request.json
    source = data.get("source")
    amount = data.get("amount")

    conn = get_db_connection()
    conn.execute("INSERT INTO incomes (source, amount) VALUES (?, ?)", (source, amount))
    conn.commit()
    conn.close()

    return jsonify({"message": "Income added successfully"}), 201

# ---------------- GET INCOMES ----------------
@app.route("/incomes", methods=["GET"])
def get_incomes():
    conn = get_db_connection()
    incomes = conn.execute("SELECT * FROM incomes").fetchall()
    conn.close()

    return jsonify([dict(row) for row in incomes])

## DELETE EXPENSE
@app.route("/delete-expense/<int:id>", methods=["DELETE"])
def delete_expense(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM expenses WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Expense deleted successfully"})

# DELETE INCOME
@app.route("/delete-income/<int:id>", methods=["DELETE"])
def delete_income(id):
    conn = get_db_connection()
    conn.execute("DELETE FROM incomes WHERE id = ?", (id,))
    conn.commit()
    conn.close()
    return jsonify({"message": "Income deleted successfully"})

# ---------------- RUN SERVER ----------------
if __name__ == "__main__":
    app.run(debug=True)