from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import math
import easyocr
import numpy as np
from PIL import Image
from rapidfuzz import process, fuzz

app = Flask(__name__)
CORS(app)
reader = easyocr.Reader(['en'])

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

    pharmacy_id INTEGER,

    medicine_name TEXT,

    company TEXT,

    price REAL,

    quantity INTEGER

    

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

    maps_link TEXT,

    latitude REAL,

    longitude REAL,

    password TEXT

)
""")
    


    conn.commit()

    conn.close()

   


#calculating distance
def calculate_distance(lat1, lon1, lat2, lon2):

    R = 6371

    lat1 = math.radians(float(lat1))
    lon1 = math.radians(float(lon1))
    lat2 = math.radians(float(lat2))
    lon2 = math.radians(float(lon2))

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(lat1)
        * math.cos(lat2)
        * math.sin(dlon / 2) ** 2
    )

    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return round(R * c, 2)


#all medicine names in database 
def get_all_medicines():

    conn = sqlite3.connect("medchecker.db")

    cur = conn.cursor()

    cur.execute("""
        SELECT DISTINCT medicine_name
        FROM medicines
    """)

    medicines = [row[0] for row in cur.fetchall()]

    conn.close()

    return medicines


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
    maps_link = data["maps_link"]
    latitude = data["latitude"]
    longitude = data["longitude"]
    password = data["password"]

    conn = sqlite3.connect("medchecker.db")

    cur = conn.cursor()

    cur.execute("""
    INSERT INTO pharmacies(pharmacy_name,owner_name,license_number,email,phone,location,maps_link,latitude,longitude,password
    )
    VALUES(?,?,?,?,?,?,?,?,?,?)
    """,
    (pharmacy_name,owner_name,license_number,email,phone,location, maps_link,latitude,longitude,password)
    )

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
            "location": pharmacy[6],
            "maps_link": pharmacy[7],
            "latitude": pharmacy[8],
            "longitude": pharmacy[9]
        }
        })

    else:

        return jsonify({
            "status": "error",
            "message": "Invalid Email or Password"
        }) 
    


@app.route("/addmedicine", methods=["POST"])
def add_medicine():

    data = request.get_json()

    pharmacy_id = data["pharmacy_id"]
    medicine_name = data["medicine_name"]
    company = data["company"]
    price = data["price"]
    quantity = data["quantity"]
    

    conn = sqlite3.connect("medchecker.db")
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO medicines(
            pharmacy_id,
            medicine_name,
            company,
            price,
            quantity
            
        )
        VALUES(?,?,?,?,?)
    """, (
        pharmacy_id,
        medicine_name,
        company,
        price,
        quantity,
        
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Medicine Added Successfully"
    })


@app.route("/viewmedicine", methods=["POST"])
def view_medicine():

    data = request.get_json()

    pharmacy_id = data["pharmacy_id"]
    search = data["search"]

    conn = sqlite3.connect("medchecker.db")
    conn.row_factory = sqlite3.Row

    cur = conn.cursor()

    if search == "":

        cur.execute("""
            SELECT *
            FROM medicines
            WHERE pharmacy_id=?
        """, (pharmacy_id,))

    else:

        cur.execute("""
            SELECT *
            FROM medicines
            WHERE pharmacy_id=?
            AND medicine_name LIKE ?
        """, (pharmacy_id, "%" + search + "%"))

    medicines = cur.fetchall()

    conn.close()

    medicine_list = []

    for medicine in medicines:

        medicine_list.append({

            "id": medicine["id"],
            "medicine_name": medicine["medicine_name"],
            "company": medicine["company"],
            "price": medicine["price"],
            "quantity": medicine["quantity"]

        })

    return jsonify(medicine_list)

@app.route("/updatemedicine", methods=["PUT"])
def update_medicine():

    data = request.get_json()

    medicine_id = data["id"]
    medicine_name = data["medicine_name"]
    company = data["company"]
    price = data["price"]
    quantity = data["quantity"]

    conn = sqlite3.connect("medchecker.db")
    cur = conn.cursor()

    cur.execute("""
        UPDATE medicines
        SET
            medicine_name=?,
            company=?,
            price=?,
            quantity=?
        WHERE id=?
    """, (
        medicine_name,
        company,
        price,
        quantity,
        medicine_id
    ))

    conn.commit()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Medicine Updated Successfully"
    })


@app.route("/deletemedicine", methods=["DELETE"])
def delete_medicine():

    data = request.get_json()

    medicine_id = data["id"]

    conn = sqlite3.connect("medchecker.db")
    cur = conn.cursor()

    cur.execute("""
        DELETE FROM medicines
        WHERE id=?
    """, (medicine_id,))

    conn.commit()
    conn.close()

    return jsonify({

        "status": "success",

        "message": "Medicine Deleted Successfully"

    })


@app.route("/searchmedicine", methods=["POST"])
def search_medicine():

    data = request.get_json()

    medicine_name = data["medicine_name"]
    user_latitude = data["user_latitude"]
    user_longitude = data["user_longitude"]


    conn = sqlite3.connect("medchecker.db")

    conn.row_factory = sqlite3.Row

    cur = conn.cursor()

    cur.execute("""
        SELECT

        m.id,
        p.pharmacy_name,
        m.medicine_name,
        m.company,
        m.price,
        m.quantity,

        p.location,
        p.maps_link,
        p.latitude,
        p.longitude
        FROM medicines m
        JOIN pharmacies p
        ON m.pharmacy_id = p.id
        WHERE m.medicine_name LIKE ?
    """, ("%"+medicine_name+"%",))

    medicines = cur.fetchall()

    conn.close()

    medicine_list = []

    for medicine in medicines:

        distance = calculate_distance(
        
                        user_latitude,
                        user_longitude,
        
                        medicine["latitude"],
                        medicine["longitude"]
        
                    )
        #testing location accuracy
        print("--------------------------------")
        print("Pharmacy :", medicine["pharmacy_name"])
        print("User Location :", user_latitude, user_longitude)
        print("Pharmacy Location :", medicine["latitude"], medicine["longitude"])
        print("Distance :", distance)
        

        medicine_list.append({

            "id": medicine["id"],
            "pharmacy_name": medicine["pharmacy_name"],
            "medicine_name": medicine["medicine_name"],
            "company": medicine["company"],
            "price": medicine["price"],
            "quantity": medicine["quantity"],
            "location": medicine["location"],
            "maps_link": medicine["maps_link"],
            "latitude": medicine["latitude"],
            "longitude": medicine["longitude"],
            "distance": distance
        })
    medicine_list.sort(key=lambda x: x["distance"])
    medicine_list = medicine_list[:10]
    #after sorting location
    print("\nAfter Sorting")

    for medicine in medicine_list:
        print(medicine["pharmacy_name"], medicine["distance"])
    

    return jsonify(medicine_list)


@app.route("/readprescription", methods=["POST"])
def read_prescription():
    print("1. Request received")

    if "prescription" not in request.files:

        return jsonify({
            "status": "error",
            "message": "No file uploaded"
        })

    file = request.files["prescription"]
    print("2. File received")

    image = Image.open(file.stream)
    print("3. Image opened")

    image = np.array(image)

    print("4. OCR starting")
    result = reader.readtext(image)
    print("5. OCR finished")
    

    # Extract all OCR text
    ocr_text = []

    for item in result:

        text = item[1].strip()

        if text != "":

            ocr_text.append(text)
            #ocr read text(debugging)
            print(text)

    # Get all medicines from database
    database_medicines = get_all_medicines()
    print("6. Database medicines:", len(database_medicines))

    matched_medicines = []

    ignore_words = {

        "PRESCRIPTION",
        "DOCTOR",
        "NAME",
        "ADDRESS",
        "DATE",
        "DAYS",
        "TAB",
        "MG",
        "ROUTE",
        "DOSAGE",
        "FREQUENCY",
        "PERIOD",
        "GST",
        "PATIENT",
        "UHID"

    }

    

    # Match OCR text with medicine names
    for text in ocr_text:

        text = text.upper().strip()
        if len(text) < 5:
            continue
        if text in ignore_words:
            continue

        match = process.extractOne(

            text,

            database_medicines,

            scorer=fuzz.WRatio

        )

        if match:

            medicine_name = match[0]

            score = match[1]
#matching ratio(debugging)

            print(text, "->", medicine_name, score)

            if score >=75:

                matched_medicines.append(medicine_name)

    # Remove duplicates
    matched_medicines = list(set(matched_medicines))

    print("7. Matched medicines:", matched_medicines)
    return jsonify({

        "status": "success",

        "medicines": matched_medicines

    })

@app.route("/prescriptionpharmacies", methods=["POST"])
def prescription_pharmacies():

    data = request.get_json()

    medicine_names = data["medicines"]

    user_latitude = data["user_latitude"]
    user_longitude = data["user_longitude"]

    conn = sqlite3.connect("medchecker.db")
    conn.row_factory = sqlite3.Row

    cur = conn.cursor()

    pharmacy_data = {}

    for medicine_name in medicine_names:

        cur.execute("""
            SELECT
                m.id AS medicine_id,
                m.medicine_name,
                m.company,
                m.price,
                m.quantity,

                p.id AS pharmacy_id,
                p.pharmacy_name,
                p.location,
                p.maps_link,
                p.latitude,
                p.longitude

            FROM medicines m

            JOIN pharmacies p
            ON m.pharmacy_id = p.id

            WHERE m.medicine_name = ?
        """, (medicine_name,))

        medicines = cur.fetchall()

        for medicine in medicines:

            pharmacy_id = medicine["pharmacy_id"]

            if pharmacy_id not in pharmacy_data:

                distance = calculate_distance(
                    user_latitude,
                    user_longitude,
                    medicine["latitude"],
                    medicine["longitude"]
                )

                pharmacy_data[pharmacy_id] = {

                    "pharmacy_id": pharmacy_id,
                    "pharmacy_name": medicine["pharmacy_name"],
                    "location": medicine["location"],
                    "maps_link": medicine["maps_link"],
                    "latitude": medicine["latitude"],
                    "longitude": medicine["longitude"],
                    "distance": distance,
                    "medicines": []

                }

            pharmacy_data[pharmacy_id]["medicines"].append({

                "medicine_id": medicine["medicine_id"],
                "medicine_name": medicine["medicine_name"],
                "company": medicine["company"],
                "price": medicine["price"],
                "quantity": medicine["quantity"]

            })

    conn.close()

    pharmacies = list(pharmacy_data.values())

    # Count available prescription medicines
    for pharmacy in pharmacies:

        pharmacy["medicine_count"] = len(
            pharmacy["medicines"]
        )

    # Sort nearest pharmacy first
    pharmacies.sort(
        key=lambda pharmacy: pharmacy["distance"]
    )

    # Maximum 10 pharmacies
    pharmacies = pharmacies[:10]

    return jsonify({

        "status": "success",

        "pharmacies": pharmacies

    })


if __name__ == "__main__":
    init_db()
    app.run(debug=True)    