# frozen_string_literal: true

Devise.secret_key = "4d53e0da58614505676f8e68f946132370bdea7427dd52d5015cd68872f1b5c75c3bc3d66422ba62a466845ecf4f2aca2b16178218c01bc10dc2758336b3e058"
Devise.email_regexp = Spree::Config[:default_email_regexp]
Devise.setup do |config|
  config.parent_controller = "StoreDeviseController"
  config.mailer = "UserMailer"
end
