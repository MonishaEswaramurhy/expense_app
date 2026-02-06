from flask import Flask, render_template, request
import pandas as pd

app = Flask(__name__)

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        file = request.files["file"]
        df = pd.read_csv(file)

        # make column names safe
        df.columns = df.columns.str.lower()

        # use existing columns from your dataset
        df["Category"] = df["category"]
        df["Amount"] = df["amount"]

        total = df["Amount"].sum()
        category_data = df.groupby("Category")["Amount"].sum().to_dict()

        mean_amt = df["Amount"].mean()
        std_amt = df["Amount"].std()
        unusual = df[df["Amount"] > mean_amt + 2 * std_amt]

        return render_template(
            "results.html",
            total=total,
            categories=category_data,
            unusual=unusual.to_dict(orient="records")
        )

    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)
