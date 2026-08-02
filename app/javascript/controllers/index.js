import { application } from "./application"

import HelloController from "./hello_controller"
application.register("hello", HelloController)

import CartPageController from "./cart_page_controller"
application.register("cart_page", CartPageController)

import CheckoutPaymentController from "./checkout_payment_controller"
application.register("checkout_payment", CheckoutPaymentController)

import drawerController from "./drawer_controller"
application.register("drawer", drawerController)

import localeSelectorController from "./locale_selector_controller"
application.register("locale_selector", localeSelectorController)

import searchController from "./search_controller"
application.register("search", searchController)

import solidusStripeConfirmController from "./solidus_stripe_confirm_controller"
application.register("solidus_stripe_confirm", solidusStripeConfirmController)

import solidusStripePaymentController from "./solidus_stripe_payment_controller"
application.register("solidus_stripe_payment", solidusStripePaymentController)

import themeSwitcherController from "./theme_switcher_controller"
application.register("theme_switcher", themeSwitcherController)

import topBarController from "./top_bar_controller"
application.register("top_bar", topBarController)