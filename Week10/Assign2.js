<script>
        const products = {
            'macbook-air-m2': {
                title: 'MacBook Air M2',
                description: '13.6-inch Liquid Retina display, 8-core CPU, 8GB unified memory, 256GB SSD storage. The new MacBook Air is more portable than ever and features the blazing-fast M2 chip.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=MacBook+Air+M2',
                price: '1099',
                oldPrice: '1199',
                reviews: '(120)',
                specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD', '13.6-inch Liquid Retina display']
            },
            'macbook-pro-m3': {
                title: 'MacBook Pro 14-inch M3',
                description: '14.2-inch Liquid Retina XDR display, M3 Pro chip. The MacBook Pro with M3 is a pro-level machine, offering extraordinary performance and longer battery life.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=MacBook+Pro+M3',
                price: '1449',
                oldPrice: '1599',
                reviews: '(85)',
                specs: ['11-core CPU', '14-core GPU', '18GB unified memory', '512GB SSD', '14.2-inch Liquid Retina XDR display']
            },
            'imac-m3': {
                title: 'iMac M3',
                description: '24-inch 4.5K Retina display, 8-core CPU, 8GB unified memory, 256GB SSD storage. The beautiful all-in-one desktop that looks great in any space, powered by Apple M3.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=iMac+M3',
                price: '1199',
                oldPrice: '1299',
                reviews: '(60)',
                specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD', '24-inch 4.5K Retina display']
            },
            'mac-mini-m2': {
                title: 'Mac Mini M2',
                description: '8-core CPU, 10-core GPU, 8GB unified memory, 256GB SSD storage. The desktop that does it all, now with Apple M2 and an even smaller footprint.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=Mac+Mini+M2',
                price: '549',
                oldPrice: '599',
                reviews: '(45)',
                specs: ['8-core CPU', '10-core GPU', '8GB unified memory', '256GB SSD']
            },
            'mac-studio-m2-max': {
                title: 'Mac Studio M2 Max',
                description: '12-core CPU, 30-core GPU, 32GB unified memory, 512GB SSD storage. Unprecedented performance and extensive connectivity for professional workflows.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=Mac+Studio+M2+Max',
                price: '1799',
                oldPrice: '1999',
                reviews: '(30)',
                specs: ['12-core CPU', '30-core GPU', '32GB unified memory', '512GB SSD']
            },
            'macbook-air-m1': {
                title: 'MacBook Air M1',
                description: '13.3-inch Retina display, 8-core CPU, 7-core GPU, 8GB unified memory, 256GB SSD storage. The iconic Air design, now with the powerful and efficient M1 chip.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=MacBook+Air+M1',
                price: '899',
                oldPrice: '999',
                reviews: '(200)',
                specs: ['8-core CPU', '7-core GPU', '8GB unified memory', '256GB SSD', '13.3-inch Retina display']
            },
            'macbook-pro-16': {
                title: 'MacBook Pro 16-inch',
                description: '16.2-inch Liquid Retina XDR display, M3 Pro chip. A powerhouse for creative pros, with an expansive display and incredible performance.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=MacBook+Pro+16',
                price: '2299',
                oldPrice: '2499',
                reviews: '(75)',
                specs: ['12-core CPU', '18-core GPU', '18GB unified memory', '512GB SSD', '16.2-inch Liquid Retina XDR display']
            },
            'mac-pro-m2-ultra': {
                title: 'Mac Pro M2 Ultra',
                description: '24-core CPU, 76-core GPU, 128GB unified memory, 1TB SSD storage. The ultimate Mac for demanding professionals, offering massive performance and PCIe expansion.',
                image: 'https://placehold.co/600x600/e5e7eb/4b5563?text=Mac+Pro+M2+Ultra',
                price: '6499',
                oldPrice: '6999',
                reviews: '(15)',
                specs: ['24-core CPU', '76-core GPU', '128GB unified memory', '1TB SSD']
            }
        };

        function showProductDetail(productId) {
            const product = products[productId];
            if (!product) {
                console.error("Product not found:", productId);
                return;
            }

            // Hide product list page
            document.getElementById('product-list-page').classList.add('hidden');

            // Show product detail page
            const detailPage = document.getElementById('product-detail-page');
            detailPage.classList.remove('hidden');

            // Populate the detail page with product data
            document.getElementById('product-image').src = product.image;
            document.getElementById('product-image').alt = product.title;
            document.getElementById('product-title').innerText = product.title;
            document.getElementById('product-description').innerText = product.description;
            document.getElementById('product-price').innerText = `$${product.price}`;
            document.getElementById('product-old-price').innerText = `$${product.oldPrice}`;
            document.getElementById('product-reviews').innerText = `${product.reviews} Reviews`;
            document.getElementById('product-discount').innerText = `Save $${parseInt(product.oldPrice) - parseInt(product.price)}`;

            const specsList = document.getElementById('product-specs');
            specsList.innerHTML = '';
            product.specs.forEach(spec => {
                const li = document.createElement('li');
                li.innerText = spec;
                specsList.appendChild(li);
            });
        }

        function showProductList() {
            document.getElementById('product-detail-page').classList.add('hidden');
            document.getElementById('product-list-page').classList.remove('hidden');
        }
    </script>

</body>
</html>
