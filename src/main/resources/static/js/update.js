const form = document.getElementById('updateForm');
       const msg = document.getElementById('responseMsg');

       form.addEventListener('submit', function (event) {
           event.preventDefault();

           const id = document.getElementById('id').value;
           const product = {
               name: document.getElementById('name').value,
               price: parseFloat(document.getElementById('price').value),
               count: parseInt(document.getElementById('count').value)
           };

           fetch(`http://localhost:8081/api/products/${id}`, {
               method: 'PUT',
               headers: {
                   'Content-Type': 'application/json'
               },
               body: JSON.stringify(product)
           })
           .then(response => {
               if (!response.ok) {
                   throw new Error("Product not found or update failed.");
               }
               return response.json();
           })
           .then(data => {
               msg.textContent = "✅ Product updated successfully!";
               msg.className = 'success';
           })
           .catch(error => {
               msg.textContent = "❌ Error: " + error.message;
               msg.className = 'error';
           });
       });