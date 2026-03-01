package com.jobportal.security.jwt;

import com.jobportal.security.services.UserPrincipal;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtUtils {
    private static final Logger logger = LoggerFactory.getLogger(JwtUtils.class);

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    @Value("${app.jwt.expiration}")
    private int jwtExpirationMs;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public String generateJwtToken(Authentication authentication) {
    UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
    
    Date issuedAt = new Date();
    Date expiration = new Date(issuedAt.getTime() + jwtExpirationMs);
    
    System.out.println("🔑 Generating JWT token for user: " + userPrincipal.getUsername());
    System.out.println("🔑 Issued at: " + issuedAt);
    System.out.println("🔑 Expires at: " + expiration);
    System.out.println("🔑 Expiration duration: " + (jwtExpirationMs / 1000 / 60) + " minutes");

    String token = Jwts.builder()
            .setSubject(userPrincipal.getUsername())
            .setIssuedAt(issuedAt)
            .setExpiration(expiration)
            .signWith(getSigningKey())
            .compact();
            
    System.out.println("✅ JWT token generated (first 30 chars): " + token.substring(0, Math.min(30, token.length())) + "...");
    return token;
}

    public String getUserNameFromJwtToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }

    public boolean validateJwtToken(String authToken) {
    try {
        System.out.println("🔍 Validating JWT token...");
        System.out.println("🔍 Token (first 30 chars): " + authToken.substring(0, Math.min(30, authToken.length())) + "...");
        System.out.println("🔍 JWT Secret length: " + jwtSecret.length());
        
        Jwts.parserBuilder()
            .setSigningKey(getSigningKey())
            .build()
            .parseClaimsJws(authToken);
            
        System.out.println("✅ JWT token validation SUCCESS");
        return true;
        
    } catch (MalformedJwtException e) {
        System.out.println("❌ Invalid JWT token: " + e.getMessage());
    } catch (ExpiredJwtException e) {
        System.out.println("❌ JWT token is EXPIRED: " + e.getMessage());
        System.out.println("❌ Expiration time: " + e.getClaims().getExpiration());
        System.out.println("❌ Current time: " + new Date());
    } catch (UnsupportedJwtException e) {
        System.out.println("❌ JWT token is unsupported: " + e.getMessage());
    } catch (IllegalArgumentException e) {
        System.out.println("❌ JWT claims string is empty: " + e.getMessage());
    } catch (Exception e) {
        System.out.println("❌ JWT validation error: " + e.getMessage());
        e.printStackTrace();
    }
    return false;
}
}
