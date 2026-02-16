package com.letrasvivas.model;

public class Interpretation {
    private String historicalContext;
    private String thematicAnalysis;
    private String authorProfile;
    private String styleAnalysis;

    public Interpretation() {}

    public Interpretation(String historicalContext, String thematicAnalysis,
                          String authorProfile, String styleAnalysis) {
        this.historicalContext = historicalContext;
        this.thematicAnalysis = thematicAnalysis;
        this.authorProfile = authorProfile;
        this.styleAnalysis = styleAnalysis;
    }

    public String getHistoricalContext() { return historicalContext; }
    public void setHistoricalContext(String historicalContext) { this.historicalContext = historicalContext; }
    public String getThematicAnalysis() { return thematicAnalysis; }
    public void setThematicAnalysis(String thematicAnalysis) { this.thematicAnalysis = thematicAnalysis; }
    public String getAuthorProfile() { return authorProfile; }
    public void setAuthorProfile(String authorProfile) { this.authorProfile = authorProfile; }
    public String getStyleAnalysis() { return styleAnalysis; }
    public void setStyleAnalysis(String styleAnalysis) { this.styleAnalysis = styleAnalysis; }
}
