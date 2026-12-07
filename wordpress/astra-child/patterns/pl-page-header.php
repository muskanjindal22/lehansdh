<?php
/**
 * Title: PL Page header
 * Slug: astra-child/pl-page-header
 * Categories: phillip-lehans
 * Description: Shorter photo banner with label and page title for inner pages.
 */
?>
<!-- wp:cover {"url":"<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/village-beaches-2020-03.jpg","dimRatio":60,"customOverlayColor":"#121316","minHeight":60,"minHeightUnit":"vh","contentPosition":"bottom left","align":"full","className":"pl-page-header"} -->
<div class="wp-block-cover alignfull has-custom-content-position is-position-bottom-left pl-page-header" style="min-height:60vh"><img class="wp-block-cover__image-background" alt="" src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/village-beaches-2020-03.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-60 has-background-dim" style="background-color:#121316"></span><div class="wp-block-cover__inner-container"><!-- wp:paragraph {"className":"is-style-pl-label"} -->
<p class="is-style-pl-label">Phillip Lehans Photography</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Page title</h1>
<!-- /wp:heading --></div></div>
<!-- /wp:cover -->
