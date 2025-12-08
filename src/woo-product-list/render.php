<?php

// Check for WooCommerce dependency early
if (!class_exists('WooCommerce')) {
    return '<p>' . esc_html__("Please install and active WooCommerce", "your-text-domain"). '</p>';
}

// 1. Parse and sanitize attributes
$attributes = wp_parse_args($attributes, [
    'perPage'  => 4,
    'column'   => 4,
    'category' => '',
    'orderBy'  => 'date',
    'order' =>'desc'

]);

// 2. Prepare arguments with corrections
$args = [
    'status'  => "publish",
    "limit"   => absint($attributes['perPage']),
    'orderby' => sanitize_text_field($attributes['orderBy']),
    'order' => sanitize_text_field($attributes['order']), 
];


if(!empty($attributes['category'])){
    $args['tax_query'] = [
        [
            'taxonomy' => 'product_cat',
            'field'    => 'id',
            'terms'    => absint($attributes['category']),
        ],
    ];
}

// 4. Get wrapper attributes and add dynamic column class
$column_class = 'has-' . absint($attributes['column']) . '-columns';
$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'woo-store-products ' . $column_class,
]);

$products = wc_get_products($args);

// print_r($products);


?>

<div <?php echo $wrapper_attributes; ?>>
    <div class="woo-store-products-grid">
        <?php
        if (empty($products)) {
            echo '<div class="woo-store-no-products">';
            echo esc_html__("No products found.", "your-text-domain");
            echo '</div>';
        } else {
            /** @var WC_Product $product */
            foreach($products as $product){
                $price_html = $product->get_price_html();
                ?>
                <div class="woo-store-product-card">
                    <div class="product_image">
                        <?php echo $product->get_image('woocommerce_thumbnail'); // Get image HTML ?>
                    </div>
                    <div class="product_title">
                        <a href="<?php echo esc_url($product->get_permalink()); ?>">
                            <h3><?php echo esc_html($product->get_name()); ?></h3>
                        </a>
                    </div>
                    <div class="product_price">
                        <?php echo $price_html; // Price HTML is generally safe ?>
                    </div>
                    <div class="add_to_cart">
                        <?php 
                        echo do_shortcode( '[add_to_cart id="' . $product->get_id() . '"]' );
                        ?>
                    </div>
                </div>
                <?php
            }
        }
        ?>
    </div>
</div>
