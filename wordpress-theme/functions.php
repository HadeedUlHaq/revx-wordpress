<?php
/**
 * Revx Theme Functions
 *
 * @package Revx
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/* ==============================
   THEME SETUP
   ============================== */
function revx_theme_setup() {
    // Document title tag
    add_theme_support( 'title-tag' );

    // Featured images
    add_theme_support( 'post-thumbnails' );

    // HTML5 markup
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    // Custom logo
    add_theme_support( 'custom-logo', array(
        'height'      => 60,
        'width'       => 180,
        'flex-height' => true,
        'flex-width'  => true,
    ) );

    // Register navigation menus
    register_nav_menus( array(
        'primary'  => __( 'Primary Menu', 'revx' ),
        'services' => __( 'Services Menu', 'revx' ),
        'footer'   => __( 'Footer Menu', 'revx' ),
    ) );
}
add_action( 'after_setup_theme', 'revx_theme_setup' );

/* ==============================
   ENQUEUE SCRIPTS & STYLES
   ============================== */
function revx_enqueue_assets() {
    // Google Fonts – Outfit
    wp_enqueue_style(
        'revx-google-fonts',
        'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap',
        array(),
        null
    );

    // Tailwind CSS via CDN (Play CDN – perfect for themes)
    wp_enqueue_script(
        'revx-tailwind',
        'https://cdn.tailwindcss.com',
        array(),
        null,
        false
    );

    // Inline Tailwind config
    wp_add_inline_script( 'revx-tailwind', "
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Outfit', 'system-ui', 'sans-serif'],
                    },
                    colors: {
                        'revx-navy':       '#0A1B2E',
                        'revx-navy-light': '#112A46',
                        'revx-blue':       '#006DFF',
                        'revx-blue-hover': '#0058CC',
                        'revx-border':     '#1E3A5F',
                        'revx-muted':      '#8DA1B9',
                    }
                }
            }
        }
    " );

    // Theme stylesheet
    wp_enqueue_style(
        'revx-style',
        get_stylesheet_uri(),
        array( 'revx-google-fonts' ),
        wp_get_theme()->get( 'Version' )
    );

    // Mobile menu toggle script
    wp_add_inline_script( 'revx-tailwind', "
        document.addEventListener('DOMContentLoaded', function() {
            var toggle = document.getElementById('revx-mobile-toggle');
            var menu   = document.getElementById('revx-mobile-menu');
            var iconOpen = document.getElementById('revx-icon-open');
            var iconClose = document.getElementById('revx-icon-close');
            if (toggle && menu) {
                toggle.addEventListener('click', function() {
                    menu.classList.toggle('active');
                    if (menu.classList.contains('active')) {
                        iconOpen.style.display = 'none';
                        iconClose.style.display = 'block';
                    } else {
                        iconOpen.style.display = 'block';
                        iconClose.style.display = 'none';
                    }
                });
            }

            // Mobile services accordion
            var svcToggle = document.getElementById('revx-mobile-svc-toggle');
            var svcList   = document.getElementById('revx-mobile-svc-list');
            var svcChevron = document.getElementById('revx-mobile-svc-chevron');
            if (svcToggle && svcList) {
                svcToggle.addEventListener('click', function() {
                    svcList.classList.toggle('hidden');
                    svcChevron.classList.toggle('rotate-180');
                });
            }
        });
    " );
}
add_action( 'wp_enqueue_scripts', 'revx_enqueue_assets' );

/* ==============================
   CUSTOM PAGE TEMPLATES
   ============================== */
// WordPress auto-detects page-{slug}.php templates.
// We use: page-services.php, page-about.php, page-contact.php.

/* ==============================
   EXCERPT LENGTH
   ============================== */
function revx_excerpt_length( $length ) {
    return 30;
}
add_filter( 'excerpt_length', 'revx_excerpt_length' );

/* ==============================
   WIDGETS (optional sidebar)
   ============================== */
function revx_widgets_init() {
    register_sidebar( array(
        'name'          => __( 'Blog Sidebar', 'revx' ),
        'id'            => 'blog-sidebar',
        'before_widget' => '<div class="mb-8 border-2 border-revx-border bg-revx-navy-light p-6">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="text-lg font-bold text-white mb-4">',
        'after_title'   => '</h3>',
    ) );
}
add_action( 'widgets_init', 'revx_widgets_init' );
