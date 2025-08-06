function fetchProduct() {
            const id = document.getElementById("productId").value.trim();
            const resultBox = document.getElementById("result");
            const detailsBox = document.getElementById("productDetails");

            if (!id) {
                detailsBox.innerHTML = "<p class='error'>Please enter a valid Product ID.</p>";
                resultBox.style.display = "block";
                return;
            }

            fetch(`http://localhost:8081/api/products/${id}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error("Product not found");
                    }
                    return response.json();
                })
                .then(product => {
                    resultBox.style.display = "block";
                    detailsBox.innerHTML = `
                        <p><strong>ID:</strong> ${product.id}</p>
                        <p><strong>Name:</strong> ${product.name}</p>
                        <p><strong>Price:</strong> ₹${product.price}</p>
                        <p><strong>Count:</strong> ${product.count}</p>
                    `;
                })
                .catch(error => {
                    resultBox.style.display = "block";
                    detailsBox.innerHTML = `<p class='error'>${error.message}</p>`;
                });
        }