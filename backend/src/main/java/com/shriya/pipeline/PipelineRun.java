import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public class PipelineRun {

    public String id;
    public String repositoryUrl;
    public String branch;
    public String command;
    public Map<String, String> envVars;

    public PipelineStatus status;

    public LocalDateTime startTime;
    public LocalDateTime endTime;

    public List<String> logs = new ArrayList<>();

    public PipelineRun(String id, String repositoryUrl, String branch, String command, Map<String, String> envVars) {
        this.id = id;
        this.repositoryUrl = repositoryUrl;
        this.branch = branch;
        this.command = command;
        this.envVars = envVars;
        this.status = PipelineStatus.QUEUED;

        // 🔥 SET START TIME
        this.startTime = LocalDateTime.now();
    }

    public void addLog(String log) {
        logs.add(log);
    }
}
