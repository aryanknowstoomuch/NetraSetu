package com.netrasetu.controller;

import com.netrasetu.dto.LogEntryDTO;
import com.netrasetu.service.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "*")
public class LogController {

    private final LogService logService;

    @Autowired
    public LogController(LogService logService) {
        this.logService = logService;
    }

    @PostMapping
    public ResponseEntity<LogEntryDTO> createLog(@RequestBody LogEntryDTO logEntryDTO) {
        LogEntryDTO createdLog = logService.createLog(logEntryDTO);
        return new ResponseEntity<>(createdLog, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<LogEntryDTO>> getAllLogs() {
        List<LogEntryDTO> logs = logService.getAllLogs();
        return new ResponseEntity<>(logs, HttpStatus.OK);
    }
}
