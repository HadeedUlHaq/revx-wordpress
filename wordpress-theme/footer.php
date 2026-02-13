<?php
/**
 * Theme Footer
 *
 * @package Revx
 */
?>
</main>

<!-- ========== FOOTER ========== -->
<footer class="border-t-2 border-revx-border bg-revx-navy">

    <!-- CTA Section -->
    <div class="border-b-2 border-revx-border px-6 py-20 lg:px-12">
        <div class="mx-auto max-w-[95vw]">
            <p class="text-lg font-medium text-revx-muted">Talk to us today</p>
            <h2 class="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
                Don&rsquo;t be shy, say hello.
            </h2>
            <div class="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-6">
                <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"
                   class="revx-btn-primary inline-flex items-center justify-center border-2 border-revx-blue bg-revx-blue px-8 py-4 text-sm font-bold text-white">
                    Contact Us
                </a>
                <a href="mailto:info@revx.cloud"
                   class="revx-btn-outline inline-flex items-center justify-center border-2 border-revx-border px-8 py-4 text-sm font-bold text-white">
                    info@revx.cloud
                </a>
            </div>
        </div>
    </div>

    <!-- Links Grid -->
    <div class="grid gap-12 px-6 py-16 md:grid-cols-3 lg:px-12">

        <!-- Brand Column -->
        <div>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="inline-block">
                <span class="text-3xl font-bold tracking-tight text-white">
                    rev<span class="text-revx-blue">x</span>
                </span>
            </a>
            <p class="mt-4 max-w-xs text-sm leading-relaxed text-revx-muted">
                Award winning technology services since 2002. Cloud, Cyber, AI, Engineering under one roof.
            </p>
            <div class="mt-6 flex gap-4">
                <a href="#" aria-label="LinkedIn"
                   class="revx-btn-outline flex h-10 w-10 items-center justify-center border-2 border-revx-border text-revx-muted">
                    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" aria-label="Twitter"
                   class="revx-btn-outline flex h-10 w-10 items-center justify-center border-2 border-revx-border text-revx-muted">
                    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" aria-label="YouTube"
                   class="revx-btn-outline flex h-10 w-10 items-center justify-center border-2 border-revx-border text-revx-muted">
                    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
            </div>
        </div>

        <!-- Quick Links Column -->
        <div>
            <h3 class="text-sm font-bold tracking-wide text-white">Quick Links</h3>
            <ul class="mt-4 flex flex-col gap-3">
                <li><a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">Home</a></li>
                <li><a href="<?php echo esc_url( home_url( '/services/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">Services</a></li>
                <li><a href="<?php echo esc_url( home_url( '/about/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">About</a></li>
                <li><a href="<?php echo esc_url( home_url( '/case-studies/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">Case Studies</a></li>
                <li><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">Blog</a></li>
                <li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="text-sm text-revx-muted transition-colors hover:text-white">Contact</a></li>
            </ul>
        </div>

        <!-- Services Column -->
        <div>
            <h3 class="text-sm font-bold tracking-wide text-white">Services</h3>
            <ul class="mt-4 flex flex-col gap-3">
                <?php
                $footer_services = array(
                    'Managed Cloud'           => '/services/managed-cloud/',
                    'Application Engineering' => '/services/application-engineering/',
                    'Cyber Security'          => '/services/cyber-security/',
                    'Data & AI'               => '/services/data-ai/',
                    'Managed IT Services'     => '/services/managed-it/',
                    'Professional Services'   => '/services/professional-services/',
                    'Digital Advisory'        => '/services/digital-advisory/',
                );
                foreach ( $footer_services as $label => $slug ) : ?>
                    <li>
                        <a href="<?php echo esc_url( home_url( $slug ) ); ?>"
                           class="text-sm text-revx-muted transition-colors hover:text-white">
                            <?php echo esc_html( $label ); ?>
                        </a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t-2 border-revx-border px-6 py-6 lg:px-12">
        <div class="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p class="text-xs text-revx-muted">
                Copyright &copy; <?php echo date( 'Y' ); ?> revx. All rights reserved.
            </p>
            <div class="flex gap-6">
                <a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>"
                   class="text-xs text-revx-muted transition-colors hover:text-white">Privacy Policy</a>
                <a href="<?php echo esc_url( home_url( '/terms-of-use/' ) ); ?>"
                   class="text-xs text-revx-muted transition-colors hover:text-white">Terms of Use</a>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
