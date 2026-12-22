-- Backfill status lama sebelum kolom diubah menjadi ENUM NOT NULL.
UPDATE `umkm` SET `status` = 'pending' WHERE `status` IS NULL OR `status` NOT IN ('pending', 'active');

-- DropForeignKey
ALTER TABLE `product` DROP FOREIGN KEY `Product_umkmId_fkey`;

-- AlterTable
ALTER TABLE `news` MODIFY `image` VARCHAR(500) NULL;

-- AlterTable
ALTER TABLE `category` ADD COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    ADD COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0);

-- AlterTable
ALTER TABLE `product` ADD COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    ADD COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    MODIFY `image` VARCHAR(500) NULL;

-- AlterTable
ALTER TABLE `umkm` ADD COLUMN `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    ADD COLUMN `updated_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    MODIFY `status` ENUM('pending', 'active') NOT NULL DEFAULT 'pending',
    MODIFY `image` VARCHAR(500) NULL;

-- CreateIndex
CREATE INDEX `news_created_at_idx` ON `news`(`created_at`);

-- CreateIndex
CREATE UNIQUE INDEX `category_name_key` ON `category`(`name`);

-- CreateIndex
CREATE INDEX `umkm_status_name_idx` ON `umkm`(`status`, `name`);

-- AddForeignKey
ALTER TABLE `product` ADD CONSTRAINT `Product_umkmId_fkey` FOREIGN KEY (`umkmId`) REFERENCES `umkm`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

