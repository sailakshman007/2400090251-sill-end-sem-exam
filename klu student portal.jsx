<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>KLU Student Portal</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background: #f4f6f9;
        }

        header {
            background: #004aad;
            padding: 15px;
            color: white;
            text-align: center;
        }

        nav {
            background: #00347a;
            padding: 10px;
        }

        nav ul {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
            gap: 20px;
            color: white;
        }

        nav ul li {
            cursor: pointer;
            font-weight: bold;
        }

        #login {
            background: white;
            padding: 25px;
            width: 300px;
            margin: 40px auto;
            border-radius: 6px;
            box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.2);
        }

        #login h2 {
            text-align: center;
        }

        #login input {
            width: 100%;
            padding: 10px;
            margin: 8px 0;
            border-radius: 4px;
            border: 1px solid #aaa;
        }

        #login button {
            width: 100%;
            padding: 10px;
            background: #004aad;
            border: none;
            color: white;
            font-weight: bold;
            border-radius: 4px;
            cursor: pointer;
        }

        #login button:hover {
            background: #002c5c;
        }
    </style>
</head>

<body>
    <header>
        <h1>KLU Student Portal</h1>
    </header>

    <nav>
        <ul>
            <li>Home</li>
            <li>Courses</li>
            <li>Exams</li>
            <li>Profile</li>
        </ul>
    </nav>

    <section id="login">
        <h2>Student Login</h2>
        <form>
            <input type="text" placeholder="Student ID" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
        </form>
    </section>
</body>
</html>
