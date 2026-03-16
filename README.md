## Reflection Questions

#### Why is it beneficial to separate your routes, models, and database connection into different directories?

Separating routes, models, and database connections into different directories helps keep a backend project organized and easier to maintain. Each part of the application has a specific responsibility. Models define the structure of the data in the database, routes handle incoming API requests, and the database connection manages communication with the database. When these are separated, the code becomes cleaner and easier to understand. It also makes debugging simpler because we know exactly where to look if there is a problem. In larger projects, this structure allows multiple developers to work on different parts of the application without interfering with each other.

#### What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?

The difference between PUT and PATCH is how they update data. A PUT request is meant to replace the entire resource with new data. This means the client usually sends the full object, and the server overwrites the existing one. A PATCH request, on the other hand, is used to update only specific fields of a resource while leaving the rest unchanged. In many applications, a PUT /:id endpoint actually behaves more like PATCH, because it updates only the fields provided in the request rather than replacing the whole document.

#### In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?

For the DELETE route, a good practice is to return a clear response confirming that the deletion was successful. Many APIs return a status code like 200 or 204 along with either a short success message or sometimes the deleted object. A common and simple approach is returning a message such as "Item deleted successfully" with a 200 status code. This confirms to the client that the operation worked without sending unnecessary data, which keeps the API response clean and efficient.