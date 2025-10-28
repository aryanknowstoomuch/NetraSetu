package com.netrasetu.service;

import com.netrasetu.dto.LogEntryDTO;
import com.netrasetu.model.LogEntry;
import com.netrasetu.repository.LogEntryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LogService {

    private final LogEntryRepository logEntryRepository;

    @Autowired
    public LogService(LogEntryRepository logEntryRepository) {
        this.logEntryRepository = logEntryRepository;
    }

    public LogEntryDTO createLog(LogEntryDTO logEntryDTO) {
        LogEntry logEntry = new LogEntry(logEntryDTO.getActionType(), logEntryDTO.getDetails());
        logEntry = logEntryRepository.save(logEntry);
        return convertToDTO(logEntry);
    }

    public List<LogEntryDTO> getAllLogs() {
        return logEntryRepository.findAllByOrderByTimestampDesc()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private LogEntryDTO convertToDTO(LogEntry logEntry) {
        return new LogEntryDTO(
                logEntry.getId(),
                logEntry.getActionType(),
                logEntry.getTimestamp(),
                logEntry.getDetails()
        );
    }
}
