<?php
/**
 * Title: PL Hero (full screen photo)
 * Slug: astra-child/pl-hero
 * Categories: phillip-lehans
 * Description: Full-screen photo with heading, text and two buttons on the left.
 */
?>
<!-- wp:cover {"url":"<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/candlelit-kiss.jpg","dimRatio":100,"customGradient":"linear-gradient(90deg,rgba(18,19,22,0.9) 0%,rgba(18,19,22,0.6) 42%,rgba(18,19,22,0.1) 100%)","minHeight":100,"minHeightUnit":"vh","contentPosition":"center left","align":"full","className":"pl-hero"} -->
<div class="wp-block-cover alignfull has-custom-content-position is-position-center-left pl-hero" style="min-height:100vh"><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/candlelit-kiss.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-100 has-background-dim wp-block-cover__gradient-background has-background-gradient" style="background:linear-gradient(90deg,rgba(18,19,22,0.9) 0%,rgba(18,19,22,0.6) 42%,rgba(18,19,22,0.1) 100%)"></span><div class="wp-block-cover__inner-container"><!-- wp:group {"className":"pl-hero-copy"} -->
<div class="wp-block-group pl-hero-copy"><!-- wp:paragraph {"className":"is-style-pl-label"} -->
<p class="is-style-pl-label">New York photographer</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Portraits, weddings and fine art, <em>made to last</em></h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"is-style-pl-lead-sans"} -->
<p class="is-style-pl-lead-sans">Over 30 years photographing people, places and brands across New York City, the Hamptons and on assignment worldwide.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/portfolio/">View portfolio</a></div>
<!-- /wp:button -->
<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/contact/">Book a session</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div></div>
<!-- /wp:cover -->
