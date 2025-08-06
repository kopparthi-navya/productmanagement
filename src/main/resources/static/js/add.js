const form = document.getElementById('productForm');
       const msg = document.getElementById('responseMsg');

       form.addEventListener('submit', function (event) {
           event.preventDefault();

           const product = {
               name: document.getElementById('name').value,
               price: parseFloat(document.getElementById('price').value),
               count: parseInt(document.getElementById('count').value)
           };

           fetch('http://localhost:8081/api/products', {
               method: 'POST',
               headers: {
                   'Content-Type': 'application/json'
               },
               body: JSON.stringify(product)
           })
           .then(response => {
               if (!response.ok) {
                   throw new Error("Failed to save product");
               }
               return response.json();
           })
           .then(data => {
               msg.textContent = "✅ Product added successfully! ID: " + data.id;
               msg.className = 'success';
               form.reset();
           })
           .catch(error => {
               msg.textContent = "❌ Error: " + error.message;
               msg.className = 'error';
           });
       });