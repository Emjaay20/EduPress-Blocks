<?php
/**
 * Plugin Name: EduPress Blocks
 * Description: Custom Gutenberg blocks for the EduPress ecosystem.
 * Version: 1.0.0
 * Author: Yusuf Abubakar
 * Text Domain: edupress-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function edupress_blocks_init() {
	register_block_type( __DIR__ . '/assignment-card' );
}
add_action( 'init', 'edupress_blocks_init' );
