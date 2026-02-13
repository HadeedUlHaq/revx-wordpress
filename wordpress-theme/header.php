<?php
/**
 * Theme Header
 *
 * @package Revx
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#0A1B2E">
    <?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-revx-navy text-white font-sans antialiased' ); ?>>
<?php wp_body_open(); ?>

<!-- ========== NAVBAR ========== -->
<nav class="fixed top-0 left-0 right-0 z-50 border-b-2 border-revx-border bg-revx-navy/95 backdrop-blur-sm">
    <div class="flex items-center justify-between px-6 py-4 lg:px-12">

        <!-- Logo -->
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="flex items-center gap-2">
            <span class="text-2xl font-bold tracking-tight text-white">
                rev<span class="text-revx-blue">x</span>
            </span>
        </a>

        <!-- Desktop Nav -->
        <div class="hidden items-center gap-8 lg:flex">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>"
               class="text-sm font-medium text-revx-muted transition-colors hover:text-white">Home</a>

            <!-- Services dropdown -->
            <div class="revx-nav-services group relative">
                <a href="<?php echo esc_url( home_url( '/services/' ) ); ?>"
                   class="flex items-center gap-1 text-sm font-medium text-revx-muted transition-colors hover:text-white">
                    Services
                    <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </a>
                <div class="revx-nav-dropdown absolute left-0 top-full pt-2">
                    <div class="border-2 border-revx-border bg-revx-navy p-2">
                        <?php
                        $service_links = array(
                            'Managed Cloud'            => '/services/managed-cloud/',
                            'Application Engineering'  => '/services/application-engineering/',
                            'Cyber Security'           => '/services/cyber-security/',
                            'Data & AI'                => '/services/data-ai/',
                            'Managed IT Services'      => '/services/managed-it/',
                            'Professional Services'    => '/services/professional-services/',
                            'Digital Advisory'         => '/services/digital-advisory/',
                        );
                        foreach ( $service_links as $label => $slug ) : ?>
                            <a href="<?php echo esc_url( home_url( $slug ) ); ?>"
                               class="block whitespace-nowrap px-4 py-2 text-sm text-revx-muted transition-colors hover:bg-revx-blue hover:text-white">
                                <?php echo esc_html( $label ); ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>

            <a href="<?php echo esc_url( home_url( '/about/' ) ); ?>"
               class="text-sm font-medium text-revx-muted transition-colors hover:text-white">About</a>
            <a href="<?php echo esc_url( home_url( '/case-studies/' ) ); ?>"
               class="text-sm font-medium text-revx-muted transition-colors hover:text-white">Case Studies</a>
            <a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>"
               class="text-sm font-medium text-revx-muted transition-colors hover:text-white">Blog</a>
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"
               class="text-sm font-medium text-revx-muted transition-colors hover:text-white">Contact</a>
        </div>

        <!-- CTA + Mobile Toggle -->
        <div class="flex items-center gap-4">
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"
               class="revx-btn-primary hidden border-2 border-revx-blue bg-revx-blue px-6 py-2 text-sm font-bold text-white lg:block">
                Get in touch
            </a>
            <button id="revx-mobile-toggle" class="text-white lg:hidden" aria-label="Toggle menu">
                <svg id="revx-icon-open" class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                <svg id="revx-icon-close" class="h-6 w-6" style="display:none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
        </div>
    </div>

    <!-- Mobile Nav -->
    <div id="revx-mobile-menu" class="revx-mobile-menu border-t-2 border-revx-border bg-revx-navy px-6 py-6 lg:hidden">
        <div class="flex flex-col gap-4">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-lg font-medium text-white">Home</a>

            <!-- Services accordion -->
            <div>
                <button id="revx-mobile-svc-toggle" class="flex w-full items-center justify-between text-lg font-medium text-white">
                    Services
                    <svg id="revx-mobile-svc-chevron" class="h-4 w-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div id="revx-mobile-svc-list" class="hidden mt-2 flex flex-col gap-2 border-l-2 border-revx-border pl-4">
                    <?php foreach ( $service_links as $label => $slug ) : ?>
                        <a href="<?php echo esc_url( home_url( $slug ) ); ?>"
                           class="text-sm text-revx-muted transition-colors hover:text-white">
                            <?php echo esc_html( $label ); ?>
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>

            <a href="<?php echo esc_url( home_url( '/about/' ) ); ?>" class="text-lg font-medium text-white">About</a>
            <a href="<?php echo esc_url( home_url( '/case-studies/' ) ); ?>" class="text-lg font-medium text-white">Case Studies</a>
            <a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>" class="text-lg font-medium text-white">Blog</a>
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="text-lg font-medium text-white">Contact</a>
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"
               class="mt-4 border-2 border-revx-blue bg-revx-blue px-6 py-3 text-center text-sm font-bold text-white">
                Get in touch
            </a>
        </div>
    </div>
</nav>

<main>
