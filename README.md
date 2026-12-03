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
https://java-springboot-product-management.onrender.com/
https://github.com/Sharany8/spring_boot_f/blob/main/pictues/Screenshot%202026-12-02%20155222.png
https://github.com/Sharany8/spring_boot_f/blob/main/pictues/Screenshot%202026-12-03%20092853.png
https://github.com/Sharany8/spring_boot_f/blob/main/pictues/Screenshot%202026-12-03%20093506.png






