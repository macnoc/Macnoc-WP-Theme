<?php
/**
 * Functions and definitions
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package macnoc
 * @since 1.0.0
 */

/**
 * Enqueue the CSS files.
 *
 * @since 1.0.0
 *
 * @return void
 */
function macnoc_styles()
{
	wp_enqueue_style(
		'macnoc-style',
		get_stylesheet_uri(),
		[],
		wp_get_theme()->get('Version')
	);

	wp_enqueue_style(
		'macnoc-filters',
		get_template_directory_uri() . '/assets/css/filters.css',
		[],
		wp_get_theme()->get('Version')
	);

	wp_enqueue_style(
		'macnoc-interactivity',
		get_template_directory_uri() . '/assets/css/interactivity.css',
		[],
		wp_get_theme()->get('Version')
	);

	wp_enqueue_style(
		'macnoc-helpers',
		get_template_directory_uri() . '/assets/css/helpers.css',
		[],
		wp_get_theme()->get('Version')
	);
}
add_action('wp_enqueue_scripts', 'macnoc_styles');

/**
 * Enqueue the js files.
 * 
 * @since 1.0.0
 *
 * @return void
 */
function macnoc_scripts()
{
	// Enqueue main script
	wp_enqueue_script(
		'macnoc-script',
		get_template_directory_uri() . '/assets/js/script.js',
		[],
		wp_get_theme()->get('Version'),
		true
	);
}
add_action('wp_enqueue_scripts', 'macnoc_scripts');

/**
 * Load the logo shortcode.
 * 
 * @since 1.0.0
 *
 * @return void
 */
require_once get_template_directory() . '/includes/shortcodes.php';

/**
 * Allow SVG uploads. Only for trusted users.
 * 
 * @since 1.0.0
 *
 * @return void
 */
function allow_svg_uploads()
{
	if (current_user_can('upload_files')) {
		add_filter('upload_mimes', function ($mimes) {
			$mimes['svg'] = 'image/svg+xml';
			return $mimes;
		});
	}
}
add_action('init', 'allow_svg_uploads');