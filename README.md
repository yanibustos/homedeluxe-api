# 🔗 Home Deluxe – REST API

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-00758F?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)](https://sequelize.org/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

Handles all data and logic related to users, authentication, products, orders, categories and admin functionality.

## 🔐 Authentication and Roles

Successful login responses preserve the account fields and include an `accessToken` JWT. The verified token payload identifies both the account ID and account type:

- `POST /tokens` issues `{ sub: user.id, role: "user" }`.
- `POST /tokens/admin` issues `{ sub: admin.id, role: "admin" }`.

Only the `user` and `admin` roles are supported. All `/admin` routes require a valid token with `role: "admin"`. Missing or invalid authentication returns `401`; authenticated requests with a missing, unknown, or disallowed role return `403`.

Administrators can manage administrators, categories, orders, products, and users. Product and category reads remain public, but their create, edit, update, and delete routes require the `admin` role. Existing authenticated `user` and `admin` access is preserved for order and user routes; resource ownership checks are not part of this role contract.

Tokens issued before this role claim was introduced do not grant role-based access. Users and administrators must log in again to receive a compatible token.

## ⚙️ Key Features

- 🔐 JWT authentication for users and admins
- 🔁 Password recovery system with JWT and Nodemailer
- 🧾 CRUD operations for users, admins, products, orders, and categories
- 🧮 Sequelize ORM with MySQL database
- 🗃️ File uploads (e.g., product images, user and admin avatars) using Formidable
- 📦 Relational data models: users & orders, products & categories
- 🧹 Input sanitization and validation
- 🧪 Built for easy integration with the Home Deluxe frontend & admin dashboard


## 🛠️ Future Improvements

- ✅ Add pagination and sorting to API responses
- ✅ Add user role-based permissions middleware
- 📄 Generate invoices as downloadable PDFs
- 💟 Add wishlist functionality
- 🧹 Clean up and review code
