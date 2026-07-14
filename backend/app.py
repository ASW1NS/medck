from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

def init_db():

    conn = sqlite3.connect("medchecker.db")

    cur = conn.cursor()



    cur.execute("""
        CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            phone TEXT,
            location TEXT,
            password TEXT
        )
    """)


    cur.execute("""
CREATE TABLE IF NOT EXISTS medicines(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    pharmacy_name TEXT,

    medicine_name TEXT,

    company TEXT,

    price REAL,

    quantity INTEGER,

    location TEXT

)
""")
    


    cur.execute("""
CREATE TABLE IF NOT EXISTS pharmacies(

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    pharmacy_name TEXT,

    owner_name TEXT,

    license_number TEXT UNIQUE,

    email TEXT UNIQUE,

    phone TEXT,

    location TEXT,

    password TEXT

)
""")
    




    conn.commit()

    conn.close()


@app.route("/")
def home():
    
    return "backend running successfully"

    


@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    name = data["name"]
    email = data["email"]
    phone = data["phone"]
    location = data["location"]
    password = data["password"]

    conn = sqlite3.connect("medchecker.db")

    cur = conn.cursor()

    cur.execute("""
    INSERT INTO users(name,email,phone,location,password)
    VALUES(?,?,?,?,?)
    """,(name,email,phone,location,password))

    conn.commit()

    conn.close()

    return jsonify({
        "message":"User Registered Successfully"
    })



@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data["email"]
    password = data["password"]

    conn = sqlite3.connect("medchecker.db")
    cur = conn.cursor()

    cur.execute("""
        SELECT * FROM users
        WHERE email=? AND password=?
    """, (email, password))

    user = cur.fetchone()

    conn.close()

    if user:

        return jsonify({
            "status": "success",
            "message": "Login Successful",
             "user": {
                "id": user[0],
                "name": user[1],
                "email": user[2],
                "phone": user[3],
                "location": user[4]
            }
        })

    else:

        return jsonify({
            "status": "error",
            "message": "Invalid Email or Password"
        })   



@app.route("/pharmacyregister", methods=["POST"])
def pharmacy_register():

    data = request.get_json()

    pharmacy_name = data["pharmacy_name"]
    owner_name = data["owner_name"]
    license_number = data["license_number"]
    email = data["email"]
    phone = data["phone"]
    location = data["location"]
    password = data["password"]

    conn = sqlite3.connect("medchecker.db")

    cur = conn.cursor()

    cur.execute("""
    INSERT INTO pharmacies(pharmacy_name,owner_name,license_number,email,phone,location,password
    )
    VALUES(?,?,?,?,?,?,?)
    """,
    (pharmacy_name,owner_name,license_number,email,phone,location,password
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status":"success",
        "message":"Pharmacy Registered Successfully"
    })


@app.route("/pharmacylogin", methods=["POST"])
def pharmacy_login():

    data = request.get_json()

    email = data["email"]
    password = data["password"]

    conn = sqlite3.connect("medchecker.db")
    cur = conn.cursor()

    cur.execute("""
        SELECT * FROM pharmacies
        WHERE email=? AND password=?
    """, (email, password))

    pharmacy = cur.fetchone()

    conn.close()

    if pharmacy:

        return jsonify({
            "status": "success",
            "message": "Login Successful",
            "pharmacy": {
            "id": pharmacy[0],
            "pharmacy_name": pharmacy[1],
            "owner_name": pharmacy[2],
            "email": pharmacy[4],
            "phone": pharmacy[5],
            "location": pharmacy[6]
        }
        })

    else:

        return jsonify({
            "status": "error",
            "message": "Invalid Email or Password"
        }) 




if __name__ == "__main__":
    init_db()
    app.run(debug=True)    