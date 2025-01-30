<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reload Page</title>
    <style>
        body {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            height: 90vh;
            margin: 0;
            background-color: #f8f9fa; /* Optional background */
        }

        .container {
            text-align: center;
        }

        img {
            max-width: 100%;
            height: 100%;
        }

        button {
            margin-top: 10px;
            padding: 8px 8px;
            font-size: 14px;
            cursor: pointer;
            border: none;
            height: 30px;
            text-align: center;
            background-color: #785eff;
            color: white;
            border-radius: 5px;
        }

        button:hover {
            background-image: linear-gradient(135deg, #3c2f80, #6c5ce7);
        }
    </style>
</head>

<body>
    <div class="container">
        <img src="/assets/images/Error pages-08.png" alt="File not available">
        <br>
        <button onclick="reloadPage()">Refresh Page</button>
    </div>

    <script>
        function reloadPage() {
            location.reload(); // Reloads the page
        }
    </script>
</body>
</html>
