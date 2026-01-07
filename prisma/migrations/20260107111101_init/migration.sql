-- CreateTable
CREATE TABLE "tools" (
    "tool_id" SERIAL NOT NULL,
    "tool_name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "description_short" TEXT NOT NULL,
    "description_long" TEXT,
    "website_url" VARCHAR(500) NOT NULL,
    "logo_url" VARCHAR(500),
    "pricing_model" VARCHAR(50) NOT NULL,
    "current_price_usd" DECIMAL(10,2),
    "price_currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "price_updated_at" TIMESTAMP(3),
    "features" JSONB,
    "integrations" JSONB,
    "target_audience" TEXT,
    "overall_rating" DECIMAL(3,2),
    "total_reviews" INTEGER DEFAULT 0,
    "rating_source" VARCHAR(50),
    "rating_updated_at" TIMESTAMP(3),
    "category_id" INTEGER,
    "meta_description" VARCHAR(160),
    "meta_keywords" TEXT,
    "status" VARCHAR(20) NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tools_pkey" PRIMARY KEY ("tool_id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "slug" VARCHAR(100) NOT NULL,
    "description" TEXT NOT NULL,
    "icon" VARCHAR(50),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_ratings" (
    "review_id" SERIAL NOT NULL,
    "tool_id" INTEGER NOT NULL,
    "rating" DECIMAL(3,2) NOT NULL,
    "review_text" TEXT NOT NULL,
    "author_name" VARCHAR(100),
    "author_email" VARCHAR(255),
    "pros_mentioned" JSONB,
    "cons_mentioned" JSONB,
    "helpful_count" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(20) NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_ratings_pkey" PRIMARY KEY ("review_id")
);

-- CreateTable
CREATE TABLE "comparison_pages" (
    "comparison_id" SERIAL NOT NULL,
    "tool_1_id" INTEGER NOT NULL,
    "tool_2_id" INTEGER NOT NULL,
    "comparison_slug" VARCHAR(255) NOT NULL,
    "h1_title" VARCHAR(255) NOT NULL,
    "meta_description" VARCHAR(160) NOT NULL,
    "comparison_matrix" JSONB,
    "content" TEXT,
    "views_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "comparison_pages_pkey" PRIMARY KEY ("comparison_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tools_tool_name_key" ON "tools"("tool_name");

-- CreateIndex
CREATE UNIQUE INDEX "tools_slug_key" ON "tools"("slug");

-- CreateIndex
CREATE INDEX "tools_category_id_idx" ON "tools"("category_id");

-- CreateIndex
CREATE INDEX "tools_status_idx" ON "tools"("status");

-- CreateIndex
CREATE INDEX "tools_slug_idx" ON "tools"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "categories_name_key" ON "categories"("name");

-- CreateIndex
CREATE UNIQUE INDEX "categories_slug_key" ON "categories"("slug");

-- CreateIndex
CREATE INDEX "user_ratings_tool_id_idx" ON "user_ratings"("tool_id");

-- CreateIndex
CREATE INDEX "user_ratings_status_idx" ON "user_ratings"("status");

-- CreateIndex
CREATE UNIQUE INDEX "comparison_pages_comparison_slug_key" ON "comparison_pages"("comparison_slug");

-- CreateIndex
CREATE INDEX "comparison_pages_tool_1_id_idx" ON "comparison_pages"("tool_1_id");

-- CreateIndex
CREATE INDEX "comparison_pages_tool_2_id_idx" ON "comparison_pages"("tool_2_id");

-- CreateIndex
CREATE INDEX "comparison_pages_comparison_slug_idx" ON "comparison_pages"("comparison_slug");

-- AddForeignKey
ALTER TABLE "tools" ADD CONSTRAINT "tools_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_ratings" ADD CONSTRAINT "user_ratings_tool_id_fkey" FOREIGN KEY ("tool_id") REFERENCES "tools"("tool_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comparison_pages" ADD CONSTRAINT "comparison_pages_tool_1_id_fkey" FOREIGN KEY ("tool_1_id") REFERENCES "tools"("tool_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comparison_pages" ADD CONSTRAINT "comparison_pages_tool_2_id_fkey" FOREIGN KEY ("tool_2_id") REFERENCES "tools"("tool_id") ON DELETE RESTRICT ON UPDATE CASCADE;
