# frozen_string_literal: true

# This migration comes from solidus_legacy_promotions_engine (originally 20230325132905)
class RemoveUnusedColumnsFromPromotionRules < ActiveRecord::Migration[5.2]
  def change
    remove_column :spree_promotion_rules, :code, :string if column_exists?(:spree_promotion_rules, :code)
    return unless column_exists?(:spree_promotion_rules, :product_group_id)

      remove_column :spree_promotion_rules, :product_group_id, :integer
  end
end
