<?php
/**
 * Title: PL Intro with photo row
 * Slug: astra-child/pl-intro
 * Categories: phillip-lehans
 * Description: Welcome text beside a row of square photos with captions.
 */
?>
<!-- wp:group {"align":"full","className":"pl-section","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull pl-section"><!-- wp:columns {"verticalAlignment":"center"} -->
<div class="wp-block-columns are-vertically-aligned-center"><!-- wp:column {"verticalAlignment":"center","width":"38%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:38%"><!-- wp:paragraph {"className":"is-style-pl-label"} -->
<p class="is-style-pl-label">Welcome</p>
<!-- /wp:paragraph -->
<!-- wp:heading -->
<h2 class="wp-block-heading">Artist, photographer and cinematographer</h2>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>A background in portraiture, fine art and photojournalism, brought to every commission, from a quiet studio portrait to a global brand campaign.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"is-style-pl-arrow-link"} -->
<p class="is-style-pl-arrow-link"><a href="/about/">About Phillip</a></p>
<!-- /wp:paragraph --></div>
<!-- /wp:column -->
<!-- wp:column {"verticalAlignment":"center","width":"62%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:62%"><!-- wp:columns {"className":"pl-photo-row"} -->
<div class="wp-block-columns pl-photo-row"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:image {"aspectRatio":"1","scale":"cover","sizeSlug":"large","linkDestination":"none","className":"is-style-pl-zoom"} -->
<figure class="wp-block-image size-large is-style-pl-zoom"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/studio-portrait-seated.jpg" alt="Studio portrait of a woman seated on a wooden chair." style="aspect-ratio:1;object-fit:cover"/><figcaption class="wp-element-caption">Portrait</figcaption></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image {"aspectRatio":"1","scale":"cover","sizeSlug":"large","linkDestination":"none","className":"is-style-pl-zoom"} -->
<figure class="wp-block-image size-large is-style-pl-zoom"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/wedding-party-steps.jpg" alt="Bride and wedding party on church steps." style="aspect-ratio:1;object-fit:cover"/><figcaption class="wp-element-caption">Wedding</figcaption></figure>
<!-- /wp:image --></div>
<!-- /wp:column -->
<!-- wp:column -->
<div class="wp-block-column"><!-- wp:image {"aspectRatio":"1","scale":"cover","sizeSlug":"large","linkDestination":"none","className":"is-style-pl-zoom"} -->
<figure class="wp-block-image size-large is-style-pl-zoom"><img src="<?php echo esc_url( get_stylesheet_directory_uri() ); ?>/assets/img/village-beaches-2020-03.jpg" alt="Long-exposure seascape with rocks in misty water." style="aspect-ratio:1;object-fit:cover"/><figcaption class="wp-element-caption">Fine art</figcaption></figure>
<!-- /wp:image --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:column --></div>
<!-- /wp:columns --></div>
<!-- /wp:group -->
