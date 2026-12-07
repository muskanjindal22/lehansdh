<?php
/**
 * Title: PL Call to action
 * Slug: astra-child/pl-cta
 * Categories: phillip-lehans
 * Description: Centred box over a dimmed photo with a button to the contact page.
 */
?>
<!-- wp:cover {"url":"<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/gallery-exhibition.jpg","dimRatio":70,"customOverlayColor":"#121316","minHeight":560,"minHeightUnit":"px","contentPosition":"center center","align":"full","className":"pl-cta"} -->
<div class="wp-block-cover alignfull pl-cta" style="min-height:560px"><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/gallery-exhibition.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-70 has-background-dim" style="background-color:#121316"></span><div class="wp-block-cover__inner-container"><!-- wp:group {"className":"is-style-pl-card"} -->
<div class="wp-block-group is-style-pl-card"><!-- wp:paragraph {"align":"center","className":"is-style-pl-label"} -->
<p class="has-text-align-center is-style-pl-label">Commissions</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Have a portrait, event or project in mind?</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">Phillip is available for portrait, event, wedding and commercial work in New York and travels internationally for assignments.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/contact/">Get in touch</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div></div>
<!-- /wp:cover -->
