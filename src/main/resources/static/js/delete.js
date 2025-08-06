const form = document.getElementById('deleteForm');
       const msg = document.getElementById('responseMsg');

       form.addEventListener('submit', function (event) {
           event.preventDefault();
           const id = document.getElementById('productId').value;

           fetch(`http://localhost:8081/api/products/${id}`, {
               method: 'DELETE'
           })
           .then(response => {
               if (response.status === 204) {
                   msg.textContent = "✅ Product deleted successfully!";
                   msg.className = "success";
               } else if (response.status === 404) {
                   throw new Error("Product not found.");
               } else {
                   throw new Error("Failed to delete product.");
               }
           })
           .catch(error => {
               msg.textContent = "❌ " + error.message;
               msg.className = "error";
           });
       });