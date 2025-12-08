import { __ } from "@wordpress/i18n";

import { InspectorControls, useBlockProps } from "@wordpress/block-editor";

import "./editor.scss";
import { useState } from "@wordpress/element";
import { useEffect } from "react";
import { PanelBody } from "@wordpress/components";
import { RangeControl } from "@wordpress/components";
import { SelectControl } from "@wordpress/components";
import { Spinner } from "@wordpress/components";
import { Notice } from "@wordpress/components";
import { Button } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const { perPage, column, orderBy, order, category } = attributes;
	const blockProps = useBlockProps({
		style: { border: "2px solid red", padding: "10px" },
	});

	const [products, setProducts] = useState([]);
	const [categories, setCategory] = useState([]);
	const [laoding, setLoading] = useState(false);
	const [error, setError] = useState(null);

	// Retrive Products form store front api
	const BASE_URL = `/wp-json/wc/store/v1`;
	const PRODUCT_ENDPOINT = `${BASE_URL}/products`;
	const PRODUCT_CATEGORIES = `${BASE_URL}/products/categories?per_page=100`;
	console.log(PRODUCT_ENDPOINT);
	console.log(PRODUCT_CATEGORIES);

	const fetchProducts = async () => {
		setLoading(true);
		setError(null);
		try {
		const params = new URLSearchParams({
           per_page:perPage,
		   order:order,
		   orderby:orderBy,
		   ...(category && {category:category})
		});
			const response = await fetch(`${PRODUCT_ENDPOINT}?${params}`);

			console.log(response);
			if (!response.ok) {
				throw new Error(`Product Fetching faild ${response.status}`);
			}
			const data = await response.json();
			// console.log(data);
			setProducts(data);
		} catch (err) {
			setError(err);
		} finally {
			setLoading(false);
		}
	};

	const fetchCategories = async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await fetch(`${PRODUCT_CATEGORIES}`);
			if (!response.ok) {
				throw new Error(`Categories Fetching faild ${response.status}`);
			}
			const data = await response.json();
			// console.log(data);
			setCategory(data);
		} catch (err) {
			setError(err);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchProducts();
	}, [perPage, column, orderBy, order, category]);

	useEffect(() => {
		fetchCategories();
	}, []);

	console.log("Cat", categories);

	return (
		<>
			<div {...blockProps}>
				<InspectorControls>
					<PanelBody title="Product Settings">
						<RangeControl
							label="Per Page Product"
							value={perPage}
							onChange={(newVal) => setAttributes({ perPage: newVal })}
							min={1}
							max={12}
						/>
						<RangeControl
							label="Column Settings"
							value={column}
							onChange={(newVal) => setAttributes({ column: column })}
							min={1}
							max={6}
						/>
						<SelectControl
							label="Order By"
							options={[
								{ label: __("Date"), value: "date" },
								{ label: __("Title"), value: "title" },
								{ label: __("Price"), value: "price" },
							]}
							value={orderBy}
							onChange={(newVal) => setAttributes({ orderBy: newVal })}
						/>

						<SelectControl
							label="Order By"
							options={[
								{ label: __("Desending"), value: "desc" },
								{ label: __("Asending"), value: "asc" },
							]}
							value={order}
							onChange={(newVal) => setAttributes({ order: newVal })}
						/>

						<SelectControl
							label="Product Category "
							options={[
								{ label: __("All"), value: "" },

								...categories.map((cat) => {
									return {
										label: cat.name,
										value: cat.id,
									};
								}),
							]}
							value={category}
							onChange={(newVal) => setAttributes({ category: newVal })}
						/>
					</PanelBody>
				</InspectorControls>

				{error && (
					<Notice isDismissible={false} status="error">
						{error}
					</Notice>
				)}

				{laoding ? (
					<div className="woo-store-products-loading">
						<Spinner />
						<p>Product Loading ......</p>
					</div>
				) : products.length > 0 ? (
					products.map((product) => (
						<div key={product.id} className="woo-store-product-card">
							<div className="product_image">
								{product.images && product.images[0] ? (
									<img style={{width:"150px", height:"150px"}} src={product.images[0].src} />
								) : (
									<div className="Not-Found">
										<p>Image Not Found</p>
									</div>
								)}
							</div>
							<div className="product_title">
								<h3>{product.name}</h3>
							</div>

							<div className="product_price">
								<h3>{product.price}</h3>
							</div>
							<div className="add_to_cart">
								{product.is_in_stock ? (
									<Button onClick={() => console.log(product.id)}>
										{product.add_to_cart.text || "Add to Crt"}
									</Button>
								) : (
									<span className="woo-store-out-of-stock">
										{__("Out of Stock", "woo-store-products")}
									</span>
								)}
							</div>
						</div>
					))
				) : (
					<div className="woo-store-no-products">
						{__("No products found.", "woo-store-products")}
					</div>
				)}
			</div>
		</>
	);
}
