<?php
/*
 * This is the child theme for Astra theme, generated with Generate Child Theme plugin by catchthemes.
 *
 * (Please see https://developer.wordpress.org/themes/advanced-topics/child-themes/#how-to-create-a-child-theme)
 */
add_action( 'wp_enqueue_scripts', 'astra_child_enqueue_styles' );
function astra_child_enqueue_styles() {
    wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
    wp_enqueue_style( 'child-style',
        get_stylesheet_directory_uri() . '/style.css',
        array('parent-style'),
        wp_get_theme()->get( 'Version' )
    );
}
/*
 * Your code goes below
 */
function custom_login_styles() {
    ?>
    <style type="text/css">
        body.login {
           background: linear-gradient(to right, #2C3EDD, #9335F1);
            /* color: #ffffff; White text color */
            font-family: 'Arial', sans-serif; /* Font style */
			background-size: contain;
            background-repeat: repeat;
        }
		.login .admin-email__heading{
			color:#fff;
		}
		.admin-email__details a, .privacy-policy-link a{
			color:#fff;
		}
        .login h1 a {
            background-image: url('/wp-content/themes/astra-child/logo/svg-image-1.svg'); /* Your logo if needed */
background-size: contain;
    background-repeat: no-repeat;
    width: 300px;
    height: 100px;
    display: block;
    margin: 0 auto 20px;
    background-position: center; 
        }
		.login a{
			color:#fff;
		}
        .login form {
            background-color: rgba(255, 255, 255, 0.1); /* Slightly transparent white background */
            padding: 20px;
            border-radius: 10px; /* Rounded corners */
            /*box-shadow: 0 0 20px rgba(0, 0, 0, 0.5); /* Shadow for depth */
            margin: 0 auto; /* Center the form */
            max-width: 400px; /* Set a maximum width for the form */
			color:#fff;
        }
        .login label {
            color: #ffffff; 
        }
        .login input[type="text"],
        .login input[type="password"] {
           border: 1px solid #ffffff;  
            border-radius: 5px; /* Rounded corners */
            padding: 10px; /* Padding for inputs */
            width: 100%; /* Full width */
            margin-bottom: 20px; /* Space between inputs */
            background-color: rgba(255, 255, 255, 0.2);
            color: #ffffff !important; 
        }
		.wp-core-ui .button-secondary:hover, .wp-core-ui .button.hover, .wp-core-ui .button:hover{
			color:#2C3EDD !important;
		}
        .login #wp-submit {
            background-color: #fff; /* red */
            border:1px solid #fff; /* Remove border */
            color: #2C3EDD; 
            cursor: pointer; /* Pointer on hover */
            padding: 10px; /* Padding for button */
            width: 100%; /* Full width */
            border-radius: 5px; /* Rounded corners */
            margin-top:10px;
        }
        .login #wp-submit:hover {
            background-color: transparent; /* Red on hover */
			border-color:#fff;
			color:#fff !important;
        }
        #nav {
            text-align: center; /* Center the navigation links */
            font-size: 12px; /* Make the font smaller */
            margin-top: 20px; /* Space above the links */
        }
        #nav a {
            color: #fff; /* Red */
            text-decoration: none; /* Remove underline */
        }
        #nav a:hover {
            text-decoration: underline; /* Underline on hover */
        }
        .login #backtoblog a, .login #nav a {
            text-decoration: none;
            color: #fff !important;
        }
        .login .button.wp-hide-pw{
            color:#fff !important;
            top: 8px !important;
        }
      
    </style>
    <?php
}
add_action('login_head', 'custom_login_styles');


// Change the login logo URL
function custom_login_logo_url() {
    return home_url(); // Change to custom URL if needed
}
add_filter('login_headerurl', 'custom_login_logo_url');

// Change the logo hover title
function custom_login_logo_title() {
    return 'Phillip Lehans Photography';
}
add_filter('login_headertext', 'custom_login_logo_title');

/*
 * Phillip Lehans design layer
 * ---------------------------
 * Colours and fonts come from Astra (Customizer > Global). The block styles and
 * patterns below only add what core blocks can't do on their own.
 */

// Show the same styles inside the block editor.
add_action( 'after_setup_theme', function () {
	add_theme_support( 'editor-styles' );
	add_editor_style( 'style.css' );
}, 20 );

// Pattern category: Inserter > Patterns > Phillip Lehans.
add_action( 'init', function () {
	register_block_pattern_category( 'phillip-lehans', array( 'label' => 'Phillip Lehans' ) );
} );

// Block styles the client can pick in the block sidebar (Styles panel).
add_action( 'init', function () {
	$styles = array(
		'core/paragraph' => array(
			'pl-label'      => 'Small label',
			'pl-lead'       => 'Lead (serif)',
			'pl-lead-sans'  => 'Lead',
			'pl-arrow-link' => 'Arrow link',
			'pl-press'      => 'Press name',
		),
		'core/image'     => array(
			'pl-zoom'   => 'Hover zoom',
			'pl-accent' => 'Accent line',
			'pl-inset'  => 'Inset (overlaps photo)',
		),
		'core/gallery'   => array( 'pl-zoom' => 'Hover zoom' ),
		'core/list'      => array( 'pl-chips' => 'Tags' ),
		'core/group'     => array(
			'pl-photo-stack' => 'Photo stack',
			'pl-card'        => 'Glass card',
			'pl-book'        => 'Book panel',
		),
		'core/cover'     => array( 'pl-tile' => 'Portfolio tile' ),
	);
	foreach ( $styles as $block => $list ) {
		foreach ( $list as $name => $label ) {
			register_block_style( $block, array( 'name' => $name, 'label' => $label ) );
		}
	}
} );
