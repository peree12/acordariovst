#ifdef __ELF__
    .section .rodata
#else
    .section .rdata,"dr"
#endif
    .balign 16
    .globl smp_piano
smp_piano: .incbin "smp/piano.raw"
    .balign 16
    .globl smp_acustica
smp_acustica: .incbin "smp/acustica.raw"
    .balign 16
    .globl smp_electrica
smp_electrica: .incbin "smp/electrica.raw"
    .balign 16
    .globl png_logo
png_logo: .incbin "logo.png"
    .globl png_logo_end
png_logo_end: .byte 0
