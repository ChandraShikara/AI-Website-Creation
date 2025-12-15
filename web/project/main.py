import streamlit as st
from langchain_google_genai import ChatGoogleGenerativeAI
import os
from dotenv import load_dotenv
import zipfile

load_dotenv()

API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    st.error("GOOGLE_API_KEY not found in .env")
    st.stop()

os.environ["GOOGLE_API_KEY"] = API_KEY

st.set_page_config(page_title="AI Website Creation", page_icon="🤖")
st.title("🤖 AI Automation Website Creation")

prompt = st.text_area("Enter your website description here:")

if st.button("Generate Website"):

    if not prompt.strip():
        st.warning("Please enter a website description.")
        st.stop()

    messages = [
        ("system", """
         You are a professional frontend web developer.

STRICT RULES:
1. The HTML MUST link styles.css using:
   <link rel="stylesheet" href="styles.css">

2. The HTML MUST link script.js before </body> using:
   <script src="script.js"></script>

3. Use a clean, dark-themed modern design using CSS only.
4. Skills MUST use visual progress bars (div-based).
5. Projects MUST be shown as cards using CSS grid or flexbox.
6. Include header and footer.
7. Frontend-only. No frameworks.

Return ONLY code.

FORMAT STRICTLY AS:

--html--
[HTML CODE]
--html--

--css--
[CSS CODE]
--css--

--javascript--
[JAVASCRIPT CODE]
--javascript--

"""),
        ("user", prompt)
    ]

    model = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash", 
        temperature=0.7
    )

    response = model.invoke(messages)

    content = response.content

    # ---------------- PARSE OUTPUT ----------------
    html = content.split("--html--")[1].split("--html--")[0].strip()
    css = content.split("--css--")[1].split("--css--")[0].strip()
    js = content.split("--javascript--")[1].split("--javascript--")[0].strip()

    # ---------------- WRITE FILES ----------------
    with open("index.html", "w", encoding="utf-8") as f:
        f.write(html)

    with open("styles.css", "w", encoding="utf-8") as f:
        f.write(css)

    with open("script.js", "w", encoding="utf-8") as f:
        f.write(js)

    # ---------------- ZIP ----------------
    with zipfile.ZipFile("website_code.zip", "w") as zipf:
        zipf.write("index.html")
        zipf.write("styles.css")
        zipf.write("script.js")

    # ---------------- DOWNLOAD ----------------
    with open("website_code.zip", "rb") as f:
        st.download_button(
            label="⬇️ Download Website Code",
            data=f,
            file_name="website_code.zip",
            mime="application/zip"
        )

    st.success("✅ Website code generated successfully!")
