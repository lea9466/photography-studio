import type { BeforeAfterDisplayStyle } from '@/lib/types/before-after-display-style'
import type { PostsDisplayStyle } from '@/lib/types/posts-display-style'

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type GalleryStatus =
  | 'draft'
  | 'public'
  | 'selection'
  | 'editing'
  | 'delivery_ready'
  | 'locked'

export type GalleryType = 'selection' | 'portfolio'

export type GalleryLayoutMode = 'separated' | 'portfolio'

export type DownloadJobType = 'preview' | 'original' | 'edited' | 'watermarked'

export type DownloadJobStatus = 'pending' | 'processing' | 'ready' | 'failed'

export type FeedbackType = 'משוב' | 'תקלה' | 'פיצ׳ר' | 'אחר'

export type Database = {
  public: {
    Tables: {
      app_settings: {
        Row: {
          id: number
          react_public_site_enabled: boolean
        }
        Insert: {
          id?: number
          react_public_site_enabled?: boolean
        }
        Update: {
          id?: number
          react_public_site_enabled?: boolean
        }
        Relationships: []
      }
      users: {
        Row: {
          id: string
          email: string | null
          name: string | null
          studio_name: string | null
          slug: string | null
          logo_url: string | null
          theme_primary: string
          theme_secondary: string
          created_at: string
          about_text: string | null
          about_title: string | null
          about_subtitle: string | null
          about_description: string | null
          contact_card_title: string | null
          contact_card_description: string | null
          address: string | null
          phone: string | null
          stat_projects: number | null
          stat_clients: number | null
          stat_experience_years: number | null
          accent_color: string | null
          selected_theme: string | null
          heading_font: string | null
          about_title_font: string | null
          hero_desktop_url: string | null
          hero_mobile_url: string | null
          hero_desktop_urls: string[]
          hero_mobile_urls: string[]
          hero_type: 'images' | 'video'
          hero_video_url: string | null
          about_image_url: string | null
          contact_desktop_url: string | null
          contact_mobile_url: string | null
          packages_desktop_url: string | null
          packages_mobile_url: string | null
          packages_title: string | null
          packages_subtitle: string | null
          contact_title: string | null
          contact_subtitle: string | null
          testimonials_title: string | null
          galleries_title: string | null
          recent_photos_title: string | null
          posts_page_title: string | null
          posts_display_style: PostsDisplayStyle
          homepage_sections: Json | null
          hero_settings: Json | null
          should_color_logo: boolean
          faq_items: Json
          faq_section_image_url: string | null
          trial_end_date: string
          trial_ending_email_sent_at: string | null
          trial_expired_email_sent_at: string | null
          subscription_tier_override: string
          displayed_gallery_id: string | null
          referral_code: string | null
          referred_by_user_id: string | null
          has_triggered_referral_bonus: boolean
          show_referral_popup: boolean
          show_welcome_popup: boolean
          testimonial_layout_type: 'carousel' | 'marquee' | 'flip-cards' | 'spotlight'
          gallery_layout_mode: GalleryLayoutMode
          site_language: 'he' | 'en'
          before_after_display_style: BeforeAfterDisplayStyle
          last_dashboard_visit_at: string | null
          dashboard_visit_count: number
          is_under_construction: boolean
          is_site_unavailable: boolean
          custom_domain_addon_purchased_at: string | null
          free_private_gallery_created: boolean
          private_gallery_tier_override: string
          client_page_accent_color: string | null
          client_page_logo_url: string | null
          client_page_hero_style: string | null
          client_page_background: string | null
          client_page_show_site_link: boolean
          hide_from_search: boolean
        }
        Insert: {
          id: string
          email?: string | null
          name?: string | null
          studio_name?: string | null
          slug?: string | null
          logo_url?: string | null
          theme_primary?: string
          theme_secondary?: string
          created_at?: string
          about_text?: string | null
          about_title?: string | null
          about_subtitle?: string | null
          about_description?: string | null
          contact_card_title?: string | null
          contact_card_description?: string | null
          address?: string | null
          phone?: string | null
          stat_projects?: number | null
          stat_clients?: number | null
          stat_experience_years?: number | null
          accent_color?: string | null
          selected_theme?: string | null
          heading_font?: string | null
          about_title_font?: string | null
          hero_desktop_url?: string | null
          hero_mobile_url?: string | null
          hero_desktop_urls?: string[]
          hero_mobile_urls?: string[]
          hero_type?: 'images' | 'video'
          hero_video_url?: string | null
          about_image_url?: string | null
          contact_desktop_url?: string | null
          contact_mobile_url?: string | null
          packages_desktop_url?: string | null
          packages_mobile_url?: string | null
          packages_title?: string | null
          packages_subtitle?: string | null
          contact_title?: string | null
          contact_subtitle?: string | null
          testimonials_title?: string | null
          galleries_title?: string | null
          recent_photos_title?: string | null
          posts_page_title?: string | null
          posts_display_style?: PostsDisplayStyle
          homepage_sections?: Json | null
          hero_settings?: Json | null
          should_color_logo?: boolean
          faq_items?: Json
          faq_section_image_url?: string | null
          trial_end_date?: string
          trial_ending_email_sent_at?: string | null
          trial_expired_email_sent_at?: string | null
          subscription_tier_override?: string
          displayed_gallery_id?: string | null
          referral_code?: string | null
          referred_by_user_id?: string | null
          has_triggered_referral_bonus?: boolean
          show_referral_popup?: boolean
          show_welcome_popup?: boolean
          testimonial_layout_type?: 'carousel' | 'marquee' | 'flip-cards' | 'spotlight'
          gallery_layout_mode?: GalleryLayoutMode
          site_language?: 'he' | 'en'
          before_after_display_style?: BeforeAfterDisplayStyle
          last_dashboard_visit_at?: string | null
          dashboard_visit_count?: number
          is_under_construction?: boolean
          is_site_unavailable?: boolean
          custom_domain_addon_purchased_at?: string | null
          free_private_gallery_created?: boolean
          private_gallery_tier_override?: string
          client_page_accent_color?: string | null
          client_page_logo_url?: string | null
          client_page_hero_style?: string | null
          client_page_background?: string | null
          client_page_show_site_link?: boolean
          hide_from_search?: boolean
        }
        Update: {
          id?: string
          email?: string | null
          name?: string | null
          studio_name?: string | null
          slug?: string | null
          logo_url?: string | null
          theme_primary?: string
          theme_secondary?: string
          created_at?: string
          about_text?: string | null
          about_title?: string | null
          about_subtitle?: string | null
          about_description?: string | null
          contact_card_title?: string | null
          contact_card_description?: string | null
          address?: string | null
          phone?: string | null
          stat_projects?: number | null
          stat_clients?: number | null
          stat_experience_years?: number | null
          accent_color?: string | null
          selected_theme?: string | null
          heading_font?: string | null
          about_title_font?: string | null
          hero_desktop_url?: string | null
          hero_mobile_url?: string | null
          hero_desktop_urls?: string[]
          hero_mobile_urls?: string[]
          hero_type?: 'images' | 'video'
          hero_video_url?: string | null
          about_image_url?: string | null
          contact_desktop_url?: string | null
          contact_mobile_url?: string | null
          packages_desktop_url?: string | null
          packages_mobile_url?: string | null
          packages_title?: string | null
          packages_subtitle?: string | null
          contact_title?: string | null
          contact_subtitle?: string | null
          testimonials_title?: string | null
          galleries_title?: string | null
          recent_photos_title?: string | null
          posts_page_title?: string | null
          posts_display_style?: PostsDisplayStyle
          homepage_sections?: Json | null
          hero_settings?: Json | null
          should_color_logo?: boolean
          faq_items?: Json
          faq_section_image_url?: string | null
          trial_end_date?: string
          trial_ending_email_sent_at?: string | null
          trial_expired_email_sent_at?: string | null
          subscription_tier_override?: string
          displayed_gallery_id?: string | null
          referral_code?: string | null
          referred_by_user_id?: string | null
          has_triggered_referral_bonus?: boolean
          show_referral_popup?: boolean
          show_welcome_popup?: boolean
          testimonial_layout_type?: 'carousel' | 'marquee' | 'flip-cards' | 'spotlight'
          gallery_layout_mode?: GalleryLayoutMode
          site_language?: 'he' | 'en'
          before_after_display_style?: BeforeAfterDisplayStyle
          last_dashboard_visit_at?: string | null
          dashboard_visit_count?: number
          is_under_construction?: boolean
          is_site_unavailable?: boolean
          custom_domain_addon_purchased_at?: string | null
          free_private_gallery_created?: boolean
          private_gallery_tier_override?: string
          client_page_accent_color?: string | null
          client_page_logo_url?: string | null
          client_page_hero_style?: string | null
          client_page_background?: string | null
          client_page_show_site_link?: boolean
          hide_from_search?: boolean
        }
        Relationships: []
      }
      announcements: {
        Row: {
          id: string
          title: string
          content: string
          icon: string
          is_active: boolean
          cta_label: string | null
          cta_href: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          icon?: string
          is_active?: boolean
          cta_label?: string | null
          cta_href?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          icon?: string
          is_active?: boolean
          cta_label?: string | null
          cta_href?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_rate_limits: {
        Row: {
          key: string
          count: number
          reset_at: string
        }
        Insert: {
          key: string
          count?: number
          reset_at: string
        }
        Update: {
          key?: string
          count?: number
          reset_at?: string
        }
        Relationships: []
      }
      billing_customers: {
        Row: {
          id: string
          user_id: string
          provider: string
          provider_customer_id: string | null
          email: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          provider: string
          provider_customer_id?: string | null
          email?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          provider?: string
          provider_customer_id?: string | null
          email?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          id: string
          code: string
          name: string
          description: string | null
          amount_agorot: number
          currency: string
          billing_interval: 'month' | 'year'
          is_active: boolean
          provider: string | null
          provider_plan_id: string | null
          compare_at_amount_agorot: number | null
          badge: string | null
          is_highlighted: boolean
          product: 'public_site' | 'private_galleries'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          code: string
          name: string
          description?: string | null
          amount_agorot: number
          currency?: string
          billing_interval: 'month' | 'year'
          is_active?: boolean
          provider?: string | null
          provider_plan_id?: string | null
          compare_at_amount_agorot?: number | null
          badge?: string | null
          is_highlighted?: boolean
          product?: 'public_site' | 'private_galleries'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          code?: string
          name?: string
          description?: string | null
          amount_agorot?: number
          currency?: string
          billing_interval?: 'month' | 'year'
          is_active?: boolean
          provider?: string | null
          provider_plan_id?: string | null
          compare_at_amount_agorot?: number | null
          badge?: string | null
          is_highlighted?: boolean
          product?: 'public_site' | 'private_galleries'
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          billing_customer_id: string | null
          plan_id: string
          provider: string
          provider_subscription_id: string | null
          status: 'pending' | 'active' | 'past_due' | 'payment_failed' | 'cancelled' | 'expired' | 'paused'
          current_period_start: string | null
          current_period_end: string | null
          cancel_at_period_end: boolean
          cancelled_at: string | null
          last_payment_at: string | null
          next_payment_at: string | null
          provider_metadata: Json
          payment_type: 'recurring' | 'one_time'
          product: 'public_site' | 'private_galleries'
          one_time_reminder_sent_at: string | null
          one_time_expired_email_sent_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          billing_customer_id?: string | null
          plan_id: string
          provider: string
          provider_subscription_id?: string | null
          status?: 'pending' | 'active' | 'past_due' | 'payment_failed' | 'cancelled' | 'expired' | 'paused'
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          last_payment_at?: string | null
          next_payment_at?: string | null
          provider_metadata?: Json
          payment_type?: 'recurring' | 'one_time'
          product?: 'public_site' | 'private_galleries'
          one_time_reminder_sent_at?: string | null
          one_time_expired_email_sent_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          billing_customer_id?: string | null
          plan_id?: string
          provider?: string
          provider_subscription_id?: string | null
          status?: 'pending' | 'active' | 'past_due' | 'payment_failed' | 'cancelled' | 'expired' | 'paused'
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          cancelled_at?: string | null
          last_payment_at?: string | null
          next_payment_at?: string | null
          provider_metadata?: Json
          payment_type?: 'recurring' | 'one_time'
          product?: 'public_site' | 'private_galleries'
          one_time_reminder_sent_at?: string | null
          one_time_expired_email_sent_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      private_gallery_tiers: {
        Row: {
          id: string
          tier: 'free' | 'starter' | 'pro' | 'unlimited'
          plan_id: string | null
          max_galleries: number
          max_photos_per_gallery: number
          is_lifetime_cap: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tier: 'free' | 'starter' | 'pro' | 'unlimited'
          plan_id?: string | null
          max_galleries: number
          max_photos_per_gallery: number
          is_lifetime_cap?: boolean
          display_order: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tier?: 'free' | 'starter' | 'pro' | 'unlimited'
          plan_id?: string | null
          max_galleries?: number
          max_photos_per_gallery?: number
          is_lifetime_cap?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_transactions: {
        Row: {
          id: string
          user_id: string | null
          subscription_id: string | null
          provider: string
          provider_transaction_id: string | null
          status: 'pending' | 'succeeded' | 'failed' | 'refunded' | 'partially_refunded' | 'disputed' | 'cancelled'
          amount_agorot: number
          currency: string
          failure_code: string | null
          failure_message: string | null
          paid_at: string | null
          raw_metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          subscription_id?: string | null
          provider: string
          provider_transaction_id?: string | null
          status: 'pending' | 'succeeded' | 'failed' | 'refunded' | 'partially_refunded' | 'disputed' | 'cancelled'
          amount_agorot: number
          currency?: string
          failure_code?: string | null
          failure_message?: string | null
          paid_at?: string | null
          raw_metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          subscription_id?: string | null
          provider?: string
          provider_transaction_id?: string | null
          status?: 'pending' | 'succeeded' | 'failed' | 'refunded' | 'partially_refunded' | 'disputed' | 'cancelled'
          amount_agorot?: number
          currency?: string
          failure_code?: string | null
          failure_message?: string | null
          paid_at?: string | null
          raw_metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_webhook_events: {
        Row: {
          id: string
          provider: string
          provider_event_id: string
          event_type: string
          payload: Json
          processing_status: 'pending' | 'processing' | 'processed' | 'ignored' | 'failed'
          processing_error: string | null
          received_at: string
          processed_at: string | null
        }
        Insert: {
          id?: string
          provider: string
          provider_event_id: string
          event_type: string
          payload: Json
          processing_status?: 'pending' | 'processing' | 'processed' | 'ignored' | 'failed'
          processing_error?: string | null
          received_at?: string
          processed_at?: string | null
        }
        Update: {
          id?: string
          provider?: string
          provider_event_id?: string
          event_type?: string
          payload?: Json
          processing_status?: 'pending' | 'processing' | 'processed' | 'ignored' | 'failed'
          processing_error?: string | null
          received_at?: string
          processed_at?: string | null
        }
        Relationships: []
      }
      clients: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string | null
          phone: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email?: string | null
          phone?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string | null
          phone?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'clients_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      contact_inquiries: {
        Row: {
          id: string
          photographer_id: string
          client_name: string
          client_email: string
          client_phone: string | null
          subject: string | null
          message: string
          email_sent_at: string | null
          email_error: string | null
          email_attempts: number
          created_at: string
        }
        Insert: {
          id?: string
          photographer_id: string
          client_name: string
          client_email: string
          client_phone?: string | null
          subject?: string | null
          message: string
          email_sent_at?: string | null
          email_error?: string | null
          email_attempts?: number
          created_at?: string
        }
        Update: {
          id?: string
          photographer_id?: string
          client_name?: string
          client_email?: string
          client_phone?: string | null
          subject?: string | null
          message?: string
          email_sent_at?: string | null
          email_error?: string | null
          email_attempts?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'contact_inquiries_photographer_id_fkey'
            columns: ['photographer_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      market_survey_responses: {
        Row: {
          user_id: string
          shows_count: number
          last_shown_at: string | null
          completed_at: string | null
          was_subscriber: boolean | null
          answers: Json | null
          can_contact: boolean | null
          created_at: string
        }
        Insert: {
          user_id: string
          shows_count?: number
          last_shown_at?: string | null
          completed_at?: string | null
          was_subscriber?: boolean | null
          answers?: Json | null
          can_contact?: boolean | null
          created_at?: string
        }
        Update: {
          user_id?: string
          shows_count?: number
          last_shown_at?: string | null
          completed_at?: string | null
          was_subscriber?: boolean | null
          answers?: Json | null
          can_contact?: boolean | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'market_survey_responses_user_id_fkey'
            columns: ['user_id']
            isOneToOne: true
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      learning_survey_responses: {
        Row: {
          user_id: string
          shows_count: number
          last_shown_at: string | null
          completed_at: string | null
          answers: Json | null
          created_at: string
        }
        Insert: {
          user_id: string
          shows_count?: number
          last_shown_at?: string | null
          completed_at?: string | null
          answers?: Json | null
          created_at?: string
        }
        Update: {
          user_id?: string
          shows_count?: number
          last_shown_at?: string | null
          completed_at?: string | null
          answers?: Json | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'learning_survey_responses_user_id_fkey'
            columns: ['user_id']
            isOneToOne: true
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      site_daily_views: {
        Row: {
          user_id: string
          day: string
          views: number
          visitors: number
        }
        Insert: {
          user_id: string
          day: string
          views?: number
          visitors?: number
        }
        Update: {
          user_id?: string
          day?: string
          views?: number
          visitors?: number
        }
        Relationships: [
          {
            foreignKeyName: 'site_daily_views_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      gallery_pass_credits: {
        Row: {
          id: string
          user_id: string
          bundle_id: string | null
          bundle_code: string
          photo_cap: number
          validity_days: number
          amount_agorot: number
          currency: string
          status: 'pending' | 'paid' | 'consumed'
          purchased_at: string | null
          consumed_by_gallery_id: string | null
          consumed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bundle_id?: string | null
          bundle_code: string
          photo_cap: number
          validity_days: number
          amount_agorot: number
          currency?: string
          status?: 'pending' | 'paid' | 'consumed'
          purchased_at?: string | null
          consumed_by_gallery_id?: string | null
          consumed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          bundle_id?: string | null
          bundle_code?: string
          photo_cap?: number
          validity_days?: number
          amount_agorot?: number
          currency?: string
          status?: 'pending' | 'paid' | 'consumed'
          purchased_at?: string | null
          consumed_by_gallery_id?: string | null
          consumed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      hero_option_tiers: {
        Row: {
          option_key: string
          tier: 'free' | 'pro'
          updated_at: string
        }
        Insert: {
          option_key: string
          tier: 'free' | 'pro'
          updated_at?: string
        }
        Update: {
          option_key?: string
          tier?: 'free' | 'pro'
          updated_at?: string
        }
        Relationships: []
      }
      gallery_pass_bundles: {
        Row: {
          id: string
          code: string
          name: string
          photo_cap: number
          validity_days: number
          amount_agorot: number
          currency: string
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          code: string
          name: string
          photo_cap: number
          validity_days: number
          amount_agorot: number
          currency?: string
          display_order: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          code?: string
          name?: string
          photo_cap?: number
          validity_days?: number
          amount_agorot?: number
          currency?: string
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      galleries: {
        Row: {
          id: string
          user_id: string
          client_id: string | null
          title: string
          slug: string | null
          status: GalleryStatus
          gallery_type: GalleryType
          password: string | null
          expires_at: string | null
          is_public: boolean
          cover_image: string | null
          created_at: string
          pass_bundle_id: string | null
          pass_photo_cap: number | null
          pass_validity_days: number | null
          pass_purchased_at: string | null
          pass_expiry_reminder_sent_at: string | null
          photos_locked_at: string | null
          deletion_warning_stage: number
          suspended_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          client_id?: string | null
          title: string
          slug?: string | null
          status?: GalleryStatus
          gallery_type?: GalleryType
          password?: string | null
          expires_at?: string | null
          is_public?: boolean
          cover_image?: string | null
          created_at?: string
          pass_bundle_id?: string | null
          pass_photo_cap?: number | null
          pass_validity_days?: number | null
          pass_purchased_at?: string | null
          pass_expiry_reminder_sent_at?: string | null
          photos_locked_at?: string | null
          deletion_warning_stage?: number
          suspended_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          client_id?: string | null
          title?: string
          slug?: string | null
          status?: GalleryStatus
          gallery_type?: GalleryType
          password?: string | null
          expires_at?: string | null
          is_public?: boolean
          cover_image?: string | null
          created_at?: string
          pass_bundle_id?: string | null
          pass_photo_cap?: number | null
          pass_validity_days?: number | null
          pass_purchased_at?: string | null
          pass_expiry_reminder_sent_at?: string | null
          photos_locked_at?: string | null
          deletion_warning_stage?: number
          suspended_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'galleries_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'galleries_client_id_fkey'
            columns: ['client_id']
            isOneToOne: false
            referencedRelation: 'clients'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'galleries_pass_bundle_id_fkey'
            columns: ['pass_bundle_id']
            isOneToOne: false
            referencedRelation: 'gallery_pass_bundles'
            referencedColumns: ['id']
          },
        ]
      }
      photos: {
        Row: {
          id: string
          gallery_id: string
          original_url: string | null
          preview_url: string | null
          watermarked_preview_url: string | null
          is_visible_to_client: boolean
          is_processed: boolean
          sort_order: number
          width: number | null
          height: number | null
          created_at: string
        }
        Insert: {
          id?: string
          gallery_id: string
          original_url?: string | null
          preview_url?: string | null
          watermarked_preview_url?: string | null
          is_visible_to_client?: boolean
          is_processed?: boolean
          sort_order?: number
          width?: number | null
          height?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          gallery_id?: string
          original_url?: string | null
          preview_url?: string | null
          watermarked_preview_url?: string | null
          is_visible_to_client?: boolean
          is_processed?: boolean
          sort_order?: number
          width?: number | null
          height?: number | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'photos_gallery_id_fkey'
            columns: ['gallery_id']
            isOneToOne: false
            referencedRelation: 'galleries'
            referencedColumns: ['id']
          },
        ]
      }
      photo_selections: {
        Row: {
          id: string
          photo_id: string
          gallery_id: string
          selected_album: boolean
          selected_edit: boolean
          created_at: string
        }
        Insert: {
          id?: string
          photo_id: string
          gallery_id: string
          selected_album?: boolean
          selected_edit?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          photo_id?: string
          gallery_id?: string
          selected_album?: boolean
          selected_edit?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'photo_selections_photo_id_fkey'
            columns: ['photo_id']
            isOneToOne: false
            referencedRelation: 'photos'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'photo_selections_gallery_id_fkey'
            columns: ['gallery_id']
            isOneToOne: false
            referencedRelation: 'galleries'
            referencedColumns: ['id']
          },
        ]
      }
      edited_photos: {
        Row: {
          id: string
          photo_id: string
          gallery_id: string
          final_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          photo_id: string
          gallery_id: string
          final_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          photo_id?: string
          gallery_id?: string
          final_url?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'edited_photos_photo_id_fkey'
            columns: ['photo_id']
            isOneToOne: false
            referencedRelation: 'photos'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'edited_photos_gallery_id_fkey'
            columns: ['gallery_id']
            isOneToOne: false
            referencedRelation: 'galleries'
            referencedColumns: ['id']
          },
        ]
      }
      download_jobs: {
        Row: {
          id: string
          gallery_id: string
          type: DownloadJobType
          status: DownloadJobStatus
          file_url: string | null
          expires_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          gallery_id: string
          type: DownloadJobType
          status?: DownloadJobStatus
          file_url?: string | null
          expires_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          gallery_id?: string
          type?: DownloadJobType
          status?: DownloadJobStatus
          file_url?: string | null
          expires_at?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'download_jobs_gallery_id_fkey'
            columns: ['gallery_id']
            isOneToOne: false
            referencedRelation: 'galleries'
            referencedColumns: ['id']
          },
        ]
      }
      gallery_settings: {
        Row: {
          id: string
          gallery_id: string
          allow_download_preview: boolean
          allow_download_original: boolean
          max_album_selection: number | null
          max_edit_selection: number | null
          album_selection_enabled: boolean
          edit_selection_enabled: boolean
          watermark_text: string | null
          watermark_position: string
          auto_apply_watermark: boolean
          created_at: string
        }
        Insert: {
          id?: string
          gallery_id: string
          allow_download_preview?: boolean
          allow_download_original?: boolean
          max_album_selection?: number | null
          max_edit_selection?: number | null
          album_selection_enabled?: boolean
          edit_selection_enabled?: boolean
          watermark_text?: string | null
          watermark_position?: string
          auto_apply_watermark?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          gallery_id?: string
          allow_download_preview?: boolean
          allow_download_original?: boolean
          max_album_selection?: number | null
          max_edit_selection?: number | null
          album_selection_enabled?: boolean
          edit_selection_enabled?: boolean
          watermark_text?: string | null
          watermark_position?: string
          auto_apply_watermark?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'gallery_settings_gallery_id_fkey'
            columns: ['gallery_id']
            isOneToOne: true
            referencedRelation: 'galleries'
            referencedColumns: ['id']
          },
        ]
      }
      feedback: {
        Row: {
          id: string
          type: FeedbackType
          name: string
          email: string
          message: string
          studio: string | null
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          type: FeedbackType
          name: string
          email: string
          message: string
          studio?: string | null
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          type?: FeedbackType
          name?: string
          email?: string
          message?: string
          studio?: string | null
          image_url?: string | null
          created_at?: string
        }
        Relationships: []
      }
      slug_redirects: {
        Row: {
          id: number
          old_slug: string
          new_slug: string
          created_at: string
        }
        Insert: {
          id?: number
          old_slug: string
          new_slug: string
          created_at?: string
        }
        Update: {
          id?: number
          old_slug?: string
          new_slug?: string
          created_at?: string
        }
        Relationships: []
      }
      photography_packages: {
        Row: {
          id: string
          user_id: string
          name: string
          price_amount: number
          duration_text: string | null
          includes: string[]
          is_active: boolean
          is_featured: boolean
          sort_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          price_amount: number
          duration_text?: string | null
          includes?: string[]
          is_active?: boolean
          is_featured?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          price_amount?: number
          duration_text?: string | null
          includes?: string[]
          is_active?: boolean
          is_featured?: boolean
          sort_order?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'photography_packages_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      testimonials: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          shoot_type: string | null
          review_date: string | null
          created_at: string
          is_featured: boolean
          sort_order: number
          image_url: string | null
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content: string
          shoot_type?: string | null
          review_date?: string | null
          created_at?: string
          is_featured?: boolean
          sort_order?: number
          image_url?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string
          shoot_type?: string | null
          review_date?: string | null
          created_at?: string
          is_featured?: boolean
          sort_order?: number
          image_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'testimonials_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      assistant_action_log: {
        Row: {
          id: string
          user_id: string
          action_type: string
          payload: Record<string, unknown>
          previous_state: Record<string, unknown>
          created_at: string
          undone_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          action_type: string
          payload: Record<string, unknown>
          previous_state?: Record<string, unknown>
          created_at?: string
          undone_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          action_type?: string
          payload?: Record<string, unknown>
          previous_state?: Record<string, unknown>
          created_at?: string
          undone_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'assistant_action_log_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      custom_domains: {
        Row: {
          id: string
          user_id: string
          hostname: string
          status: string
          cloudflare_hostname_id: string | null
          cloudflare_ownership_verification: Record<string, unknown> | null
          cloudflare_ssl_status: string | null
          vercel_attached: boolean
          vercel_verification: Record<string, unknown> | null
          google_site_verification_token: string | null
          dns_live: boolean
          last_checked_at: string | null
          last_error: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          hostname: string
          status?: string
          cloudflare_hostname_id?: string | null
          cloudflare_ownership_verification?: Record<string, unknown> | null
          cloudflare_ssl_status?: string | null
          vercel_attached?: boolean
          vercel_verification?: Record<string, unknown> | null
          google_site_verification_token?: string | null
          dns_live?: boolean
          last_checked_at?: string | null
          last_error?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          hostname?: string
          status?: string
          cloudflare_hostname_id?: string | null
          cloudflare_ownership_verification?: Record<string, unknown> | null
          cloudflare_ssl_status?: string | null
          vercel_attached?: boolean
          vercel_verification?: Record<string, unknown> | null
          google_site_verification_token?: string | null
          dns_live?: boolean
          last_checked_at?: string | null
          last_error?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'custom_domains_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      photo_edit_comparisons: {
        Row: {
          id: string
          user_id: string
          title: string | null
          description: string | null
          original_image_url: string
          original_watermarked_url: string
          edited_image_url: string
          edited_watermarked_url: string
          auto_apply_watermark: boolean
          watermark_text: string | null
          display_style: string
          sort_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title?: string | null
          description?: string | null
          original_image_url: string
          original_watermarked_url: string
          edited_image_url: string
          edited_watermarked_url: string
          auto_apply_watermark?: boolean
          watermark_text?: string | null
          display_style?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string | null
          description?: string | null
          original_image_url?: string
          original_watermarked_url?: string
          edited_image_url?: string
          edited_watermarked_url?: string
          auto_apply_watermark?: boolean
          watermark_text?: string | null
          display_style?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'photo_edit_comparisons_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      posts: {
        Row: {
          id: string
          user_id: string
          title: string
          subtitle: string | null
          content: string
          watermark_text: string | null
          auto_apply_watermark: boolean
          cover_photo_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          subtitle?: string | null
          content: string
          watermark_text?: string | null
          auto_apply_watermark?: boolean
          cover_photo_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          subtitle?: string | null
          content?: string
          watermark_text?: string | null
          auto_apply_watermark?: boolean
          cover_photo_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'posts_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }
      post_photos: {
        Row: {
          id: string
          post_id: string
          original_url: string | null
          preview_url: string | null
          watermarked_preview_url: string | null
          sort_order: number
          width: number | null
          height: number | null
          created_at: string
        }
        Insert: {
          id?: string
          post_id: string
          original_url?: string | null
          preview_url?: string | null
          watermarked_preview_url?: string | null
          sort_order?: number
          width?: number | null
          height?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          original_url?: string | null
          preview_url?: string | null
          watermarked_preview_url?: string | null
          sort_order?: number
          width?: number | null
          height?: number | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'post_photos_post_id_fkey'
            columns: ['post_id']
            isOneToOne: false
            referencedRelation: 'posts'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      record_dashboard_visit: {
        Args: { p_user_id: string }
        Returns: undefined
      }
      record_site_view: {
        Args: { p_user_id: string; p_new_visitor: boolean }
        Returns: undefined
      }
      admin_rate_limit_check: {
        Args: {
          p_key: string
          p_max_attempts: number
          p_window_seconds: number
        }
        Returns: {
          allowed: boolean
          remaining: number
          retry_after_seconds: number
        }[]
      }
      admin_studio_summary: {
        Args: { p_user_id: string }
        Returns: Record<string, number>
      }
      claim_payment_webhook_event: {
        Args: {
          p_provider: string
          p_provider_event_id: string
          p_event_type: string
          p_payload: Json
        }
        Returns: {
          webhook_event_id: string
          claimed: boolean
          current_status: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type User = Database['public']['Tables']['users']['Row']
export type Announcement = Database['public']['Tables']['announcements']['Row']
export type BillingCustomer = Database['public']['Tables']['billing_customers']['Row']
export type SubscriptionPlan = Database['public']['Tables']['subscription_plans']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type PaymentTransaction = Database['public']['Tables']['payment_transactions']['Row']
export type Client = Database['public']['Tables']['clients']['Row']
export type Gallery = Database['public']['Tables']['galleries']['Row']
export type Photo = Database['public']['Tables']['photos']['Row']
export type PhotoSelection = Database['public']['Tables']['photo_selections']['Row']
export type EditedPhoto = Database['public']['Tables']['edited_photos']['Row']
export type DownloadJob = Database['public']['Tables']['download_jobs']['Row']
export type GallerySettings = Database['public']['Tables']['gallery_settings']['Row']
export type Feedback = Database['public']['Tables']['feedback']['Row']
export type SlugRedirect = Database['public']['Tables']['slug_redirects']['Row']
export type CustomDomain = Database['public']['Tables']['custom_domains']['Row']
export type PhotographyPackage =
  Database['public']['Tables']['photography_packages']['Row']
export type Testimonial = Database['public']['Tables']['testimonials']['Row']
export type PhotoEditComparisonRow =
  Database['public']['Tables']['photo_edit_comparisons']['Row']
export type Post = Database['public']['Tables']['posts']['Row']
export type PostPhoto = Database['public']['Tables']['post_photos']['Row']

export type GalleryWithSettings = Gallery & {
  gallery_settings: GallerySettings | null
}

export type GalleryWithPhotos = Gallery & {
  photos: Photo[]
}

export type PhotoWithSelection = Photo & {
  photo_selections: PhotoSelection | null
}
