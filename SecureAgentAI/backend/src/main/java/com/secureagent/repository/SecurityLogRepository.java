package com.secureagent.repository;

import com.secureagent.entity.SecurityLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SecurityLogRepository extends JpaRepository<SecurityLog, Long> {
    List<SecurityLog> findBySourceIp(String sourceIp);
    long countByEventType(SecurityLog.EventType eventType);
    List<SecurityLog> findTop50ByOrderByTimestampDesc();
}
