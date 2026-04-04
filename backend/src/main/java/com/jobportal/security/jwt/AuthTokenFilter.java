package com.jobportal.security.jwt;

import java.io.IOException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;
import com.jobportal.security.services.UserDetailsServiceImpl;

public class AuthTokenFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    private static final Logger logger = LoggerFactory.getLogger(AuthTokenFilter.class);

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {
        try {
            String requestURI = request.getRequestURI();
            System.out.println("🔍 AuthTokenFilter - Processing request: " + requestURI);
            
            // Skip JWT validation for public auth endpoints
            if (requestURI.contains("/auth/signin") || requestURI.contains("/auth/signup") || 
                requestURI.contains("/api/auth/signin") || requestURI.contains("/api/auth/signup")) {
                System.out.println("⏭️  Skipping JWT validation for public auth endpoint");
                filterChain.doFilter(request, response);
                return;
            }
            
            String jwt = parseJwt(request);
            System.out.println("🔍 JWT Token extracted: " + (jwt != null ? "Present" : "Missing"));
            
            if (jwt != null && jwtUtils.validateJwtToken(jwt)) {
                System.out.println("✅ JWT Token is valid");
                
                String username = jwtUtils.getUserNameFromJwtToken(jwt);
                System.out.println("✅ Username from token: " + username);
                
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                System.out.println("✅ UserDetails loaded: " + userDetails.getUsername());
                
                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                
                SecurityContextHolder.getContext().setAuthentication(authentication);
                System.out.println("✅ SecurityContext set for user: " + username);
            } else {
                System.out.println("❌ JWT Token validation failed or missing");
            }
        } catch (Exception e) {
            logger.error("Cannot set user authentication: {}", e);
            System.out.println("❌ AuthTokenFilter Error: " + e.getMessage());
            e.printStackTrace();
        }

        filterChain.doFilter(request, response);
    }

    private String parseJwt(HttpServletRequest request) {
        String headerAuth = request.getHeader("Authorization");
        System.out.println("🔍 Authorization header: " + (headerAuth != null ? headerAuth : "Missing"));
        
        if (StringUtils.hasText(headerAuth) && headerAuth.startsWith("Bearer ")) {
            String token = headerAuth.substring(7);
            System.out.println("🔍 Extracted token (first 20 chars): " + token.substring(0, Math.min(20, token.length())) + "...");
            return token;
        }
        return null;
    }
}
