fetch('http://localhost:8081/api/products')
           .then(response => response.json())
           .then(data => {
               const table = document.getElementById('productTable');
               const tbody = document.getElementById('productBody');
               const message = document.getElementById('loadMessage');

               if (data.length === 0) {
                   message.textContent = "No products found.";
                   return;
               }

               data.forEach(product => {
                   const row = document.createElement('tr');
                   row.innerHTML = `
                       <td>${product.id}</td>
                       <td>${product.name}</td>
                       <td>${product.price.toFixed(2)}</td>
                       <td>${product.count}</td>
                   `;
                   tbody.appendChild(row);
               });

               table.style.display = 'table';
               message.style.display = 'none';
           })
           .catch(error => {
               document.getElementById('loadMessage').textContent = "Failed to load products.";
               console.error("Error fetching products:", error);
           });