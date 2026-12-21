/** A company name that links out when it has a site. Lives inside rows that
 *  toggle on click, so it stops the click from reaching them. */
export function CompanyLink({ company, url }: { company: string; url?: string }) {
    if (!url) return <>{company}</>

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
        >
            {company}
        </a>
    )
}
