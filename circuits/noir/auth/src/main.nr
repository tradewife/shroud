fn main(ring_share: Field, secret_share: Field, pub vault_binding: Field) {
    let combined = ring_share + secret_share;
    assert(combined == vault_binding);
}
