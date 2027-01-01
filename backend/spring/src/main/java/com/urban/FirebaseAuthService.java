package com.urban;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseToken;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.FileInputStream;
import java.io.IOException;

@Service
public class FirebaseAuthService {
    private FirebaseAuth auth;
    private final String credentialPath;

    public FirebaseAuthService(@Value("${FIREBASE_SERVICE_ACCOUNT_PATH:${GOOGLE_APPLICATION_CREDENTIALS:}}") String credentialPath) {
        this.credentialPath = credentialPath;
    }

    private FirebaseAuth auth() throws IOException {
        if (auth != null) return auth;
        GoogleCredentials credentials = credentialPath == null || credentialPath.isBlank()
            ? GoogleCredentials.getApplicationDefault()
            : GoogleCredentials.fromStream(new FileInputStream(credentialPath));
        FirebaseOptions options = FirebaseOptions.builder().setCredentials(credentials).build();
        FirebaseApp app = FirebaseApp.getApps().isEmpty()
            ? FirebaseApp.initializeApp(options)
            : FirebaseApp.getInstance();
        auth = FirebaseAuth.getInstance(app);
        return auth;
    }

    public FirebaseToken verify(String idToken) throws Exception {
        return auth().verifyIdToken(idToken);
    }
}
