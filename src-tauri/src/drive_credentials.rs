#[cfg(windows)]
mod platform {
    use std::{ffi::c_void, ptr};
    use windows_sys::Win32::Security::Credentials::{
        CredDeleteW, CredFree, CredReadW, CredWriteW, CREDENTIALW,
        CRED_PERSIST_LOCAL_MACHINE, CRED_TYPE_GENERIC,
    };

    fn target(client: &str) -> Vec<u16> {
        format!("Cojudge/GoogleDrive/{client}").encode_utf16().chain(Some(0)).collect()
    }
    pub fn save(client: &str, secret: &str) -> Result<(), String> {
        let mut name = target(client);
        let mut blob = secret.as_bytes().to_vec();
        let credential = CREDENTIALW {
            Type: CRED_TYPE_GENERIC, TargetName: name.as_mut_ptr(),
            CredentialBlobSize: blob.len() as u32, CredentialBlob: blob.as_mut_ptr(),
            Persist: CRED_PERSIST_LOCAL_MACHINE, ..Default::default()
        };
        let result = unsafe { CredWriteW(&credential, 0) };
        blob.fill(0);
        if result == 0 { Err("Could not save the Drive connection in Windows Credential Manager.".into()) }
        else { Ok(()) }
    }
    pub fn read(client: &str) -> Option<String> {
        let name = target(client);
        let mut credential: *mut CREDENTIALW = ptr::null_mut();
        if unsafe { CredReadW(name.as_ptr(), CRED_TYPE_GENERIC, 0, &mut credential) } == 0 { return None; }
        if credential.is_null() { return None; }
        let value = unsafe {
            let entry = &*credential;
            let bytes = std::slice::from_raw_parts(entry.CredentialBlob, entry.CredentialBlobSize as usize);
            String::from_utf8(bytes.to_vec()).ok()
        };
        unsafe { CredFree(credential as *const c_void) };
        value
    }
    pub fn delete(client: &str) {
        let name = target(client);
        unsafe { CredDeleteW(name.as_ptr(), CRED_TYPE_GENERIC, 0); }
    }
}

#[cfg(not(windows))]
mod platform {
    pub fn save(_: &str, _: &str) -> Result<(), String> { Ok(()) }
    pub fn read(_: &str) -> Option<String> { None }
    pub fn delete(_: &str) {}
}
pub use platform::{delete, read, save};
