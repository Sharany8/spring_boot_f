# Product Management System

Spring Boot Full-Stack Mini Project for AIET.

## Technology
- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript Fetch API
- Spring Boot 3
- Spring Data JPA
- MySQL
- Maven

## Architecture
Frontend (HTML + Bootstrap + JavaScript)
        |
        | fetch() / JSON
        v
ProductController
        |
        v
ProductService
        |
        v
ProductRepository
        |
        v
MySQL products table

## Project Structure
src/main/java/com/example/productmanagement/
- ProductManagementApplication.java
- controller/ProductController.java
- service/ProductService.java
- repository/ProductRepository.java
- model/Product.java
- exception/GlobalExceptionHandler.java

src/main/resources/
- application.properties
- static/index.html
- static/css/style.css
- static/js/app.js

## MySQL Setup
1. Install and start MySQL.
2. The application creates the database `product_db` automatically if the MySQL user has permission.
3. Open `src/main/resources/application.properties`.
4. Change:
   spring.datasource.username=root
   spring.datasource.password=student

## Run
Using Maven:
mvn clean spring-boot:run

Or:
mvn clean package
java -jar target/product-management-system-1.0.0.jar

Then open:
http://localhost:8080/

## REST API

### CRUD
GET    /api/v1/products
GET    /api/v1/products/{id}
POST   /api/v1/products
PUT    /api/v1/products/{id}
DELETE /api/v1/products/{id}

### Reports
GET /api/v1/products/reports/category?category=Electronics
GET /api/v1/products/reports/top-stock?limit=5

## Example POST JSON
{
  "productName": "Wireless Mouse",
  "category": "Electronics",
  "price": 799.00,
  "quantity": 25
}
<<<<<<< HEAD

## Validation
- Product name required
- Category required
- Price > 0
- Quantity >= 0
- Invalid data returns structured HTTP 400 response
- Missing product returns HTTP 404
- POST returns HTTP 201
- Successful DELETE returns HTTP 204

## Viva Points
1. Controller handles HTTP requests.
2. Service contains business rules.
3. Repository communicates with the database through JPA.
4. Entity maps Java objects to the MySQL table.
5. fetch() connects the JavaScript frontend to REST APIs.
6. URLSearchParams safely creates encoded query parameters.
7. DELETE handles 204 No Content without calling response.json().
=======
 
>>>>>>> d812505286e26748e3b78d6e5e373a9f6a615762
