<?php

declare(strict_types=1);

namespace Drupal\abjs_demo\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\IpUtils;
use Symfony\Component\HttpFoundation\Request;

/**
 * IP detection controller.
 *
 * Provides lightweight endpoint to detect if user is within specific IP ranges.
 * Optimized for performance with aggressive caching.
 */
final class IpDetectionController extends ControllerBase {

  /**
   * IP ranges to check (CIDR notation).
   *
   * Add IP ranges or specific IPs for detection.
   * Add '172.18.0.7' or similar for local testing as needed.
   * Move to config if need to be editable in future.
   */
  private const IP_RANGES = [
    '172.18.0.6',
  ];

  /**
   * Check if user is within defined IP ranges.
   *
   * Returns JSON response with IP detection status.
   * Route has no_cache: TRUE, so this is never cached.
   */
  public function check(Request $request): JsonResponse {
    $userIp = $this->getClientIp($request);
    $isInRange = $this->isIpInRange($userIp);

    return new JsonResponse([
      'isInRange' => $isInRange,
    ]);
  }

  /**
   * Get client IP address.
   *
   * On Pantheon, REMOTE_ADDR is pre-processed to include X-Forwarded-For
   * when available, so we can use it directly.
   *
   * @see https://docs.pantheon.io/client-ip
   */
  private function getClientIp(Request $request): string {
    // Pantheon handles X-Forwarded-For automatically in REMOTE_ADDR.
    return $request->getClientIp() ?? '';
  }

  /**
   * Check if IP is within defined ranges.
   */
  private function isIpInRange(string $ip): bool {
    if (empty($ip)) {
      return FALSE;
    }

    return IpUtils::checkIp($ip, self::IP_RANGES);
  }

}
