# S3 bucket
module "s3" {
  source = "git::https://github.com/akilengineer/terraform-modules.git//modules/InternalS3?ref=v0.1.3"

  bucket_name        = var.application_name
  versioning_enabled = true

  # The module owns the bucket policy and merges this CloudFront access
  # rule with its HTTPS-only rules. Do not add a separate
  # aws_s3_bucket_policy for this bucket.
  attach_policy = true
  policy        = data.aws_iam_policy_document.cloudfront_access.json

  tags = var.tags
}

# ACM certificate
resource "aws_acm_certificate" "website" {
  provider          = aws.use1
  domain_name       = var.domain_name
  validation_method = "DNS"

  tags = var.tags

  lifecycle {
    create_before_destroy = true
  }
}

# CloudFront distribution
module "cloudfront" {
  source = "git::https://github.com/akilengineer/terraform-modules.git//modules/InternalCloudFront?ref=v0.1.2"

  origin_domain_name  = module.s3.bucket_regional_domain_name
  aliases             = [var.domain_name]
  default_root_object = "index.html"
  price_class         = "PriceClass_100"
  certificate_arn     = aws_acm_certificate.website.arn

  tags = var.tags

  depends_on = [
    aws_acm_certificate_validation.website
  ]
}

# S3 bucket policy allowing CloudFront OAC access
data "aws_iam_policy_document" "cloudfront_access" {
  statement {
    actions   = ["s3:GetObject"]
    resources = ["${module.s3.bucket_arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [module.cloudfront.distribution_arn]
    }
  }
}

# This resource used to write the bucket policy, which conflicted with the
# policy written by the S3 module. Terraform stops tracking it without
# deleting the live policy; the module's update then replaces it.
# Delete this block once this change has been applied.
removed {
  from = aws_s3_bucket_policy.cloudfront_access

  lifecycle {
    destroy = false
  }
}
